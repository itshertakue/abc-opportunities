# ============================================================
#  ABC Opportunities – Auto Sync from ApplyNow.co.zw
#  Fetches new posts from the WordPress REST API, merges them
#  into posts.json, rebuilds the site, and deploys to Firebase.
#
#  Run manually:  powershell -ExecutionPolicy Bypass -File sync-posts.ps1
#  Or schedule it with Windows Task Scheduler (see docs).
# ============================================================

$ErrorActionPreference = "Stop"
$SCRIPT_DIR = Split-Path -Parent $MyInvocation.MyCommand.Path
$POSTS_JSON  = Join-Path $SCRIPT_DIR "src\data\posts.json"
$LOG_FILE    = Join-Path $SCRIPT_DIR "sync.log"

# ---- Category map (ID -> slug/name) ----
$CAT_MAP = @{
    7   = @{ slug = "remote";         name = "Remote" }
    3   = @{ slug = "zimbabwe";       name = "Zimbabwe" }
    9   = @{ slug = "fellowships";    name = "Fellowships" }
    10  = @{ slug = "careerhack";     name = "CareerHack" }
    100 = @{ slug = "consultancies";  name = "Consultancies" }
    102 = @{ slug = "internships";    name = "Internships" }
    101 = @{ slug = "online-courses"; name = "Online Courses" }
}

function Write-Log($msg) {
    $ts = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
    $line = "[$ts] $msg"
    Write-Host $line
    Add-Content -Path $LOG_FILE -Value $line -Encoding UTF8
}

function Decode-Html($str) {
    Add-Type -AssemblyName System.Web
    return [System.Web.HttpUtility]::HtmlDecode($str)
}

function Map-Post($p) {
    $catId = $p.categories | Where-Object { $CAT_MAP.ContainsKey([int]$_) } | Select-Object -First 1
    if (-not $catId) { $catId = 7 }
    $cat = $CAT_MAP[[int]$catId]

    $allCats = @()
    foreach ($cid in $p.categories) {
        if ($CAT_MAP.ContainsKey([int]$cid)) { $allCats += $CAT_MAP[[int]$cid].slug }
    }

    $tags = @()
    if ($p._embedded -and $p._embedded.'wp:term') {
        foreach ($tg in $p._embedded.'wp:term') {
            foreach ($t in $tg) {
                if ($t.taxonomy -eq 'post_tag' -and $t.slug) { $tags += $t.slug }
            }
        }
    }

    $img = $null
    if ($p._embedded -and $p._embedded.'wp:featuredmedia' -and $p._embedded.'wp:featuredmedia'.Count -gt 0) {
        $img = $p._embedded.'wp:featuredmedia'[0].source_url
    }

    $title   = Decode-Html $p.title.rendered
    $rawExc  = ($p.excerpt.rendered -replace '<[^>]+>', ' ' -replace '\s+', ' ').Trim()
    $excerpt = Decode-Html $rawExc
    if ($excerpt.Length -gt 180) { $excerpt = $excerpt.Substring(0,177).Trim() + "..." }

    return [PSCustomObject]@{
        id            = $p.id
        slug          = $p.slug
        title         = $title
        excerpt       = $excerpt
        content       = $p.content.rendered
        date          = $p.date
        categorySlug  = $cat.slug
        categoryName  = $cat.name
        categories    = $allCats
        tags          = $tags
        featuredImage = $img
        sourceUrl     = $p.link
    }
}

# ==== MAIN ====
Set-Location $SCRIPT_DIR
Write-Log "=== Sync started ==="

# 1. Load existing posts.json
$existingPosts = @()
$existingSlugs = @{}
if (Test-Path $POSTS_JSON) {
    $existingPosts = Get-Content -Raw -Encoding UTF8 $POSTS_JSON | ConvertFrom-Json
    foreach ($ep in $existingPosts) { $existingSlugs[$ep.slug] = $true }
    Write-Log "Loaded $($existingPosts.Count) existing posts."
} else {
    Write-Log "posts.json not found — will create fresh."
}

# 2. Determine how many pages to check (fetch newest 48 posts = 2 pages)
$API_BASE = "https://applynow.co.zw/wp-json/wp/v2/posts"
$newPosts = @()

for ($page = 1; $page -le 2; $page++) {
    $url = "${API_BASE}?per_page=24&page=${page}&_embed&orderby=date&order=desc"
    Write-Log "Fetching page $page from API..."
    try {
        $resp = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 30
        $items = $resp.Content | ConvertFrom-Json
        if ($items.Count -eq 0) { break }

        foreach ($p in $items) {
            if (-not $existingSlugs.ContainsKey($p.slug)) {
                $mapped = Map-Post $p
                $newPosts += $mapped
                Write-Log "  NEW: [$($mapped.categoryName)] $($mapped.title)"
            }
        }
    } catch {
        Write-Log "  WARNING: Failed to fetch page $page – $($_.Exception.Message)"
        break
    }
}

if ($newPosts.Count -eq 0) {
    Write-Log "No new posts found. Nothing to deploy."
    Write-Log "=== Sync done (no changes) ==="
    exit 0
}

Write-Log "$($newPosts.Count) new post(s) found."

# 3. Merge and save posts.json
$merged = @($newPosts) + @($existingPosts)
$merged = $merged | Sort-Object date -Descending

# Keep only the latest 500 posts to avoid bloating the JSON
if ($merged.Count -gt 500) {
    $merged = $merged | Select-Object -First 500
    Write-Log "Trimmed to 500 most recent posts."
}

$merged | ConvertTo-Json -Depth 6 | Set-Content -Encoding UTF8 $POSTS_JSON
Write-Log "Saved $($merged.Count) posts to posts.json."

# 4. Build
Write-Log "Running npm run build..."
$buildResult = & npm run build 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Log "ERROR: Build failed!"
    Write-Log ($buildResult | Out-String)
    exit 1
}
Write-Log "Build succeeded."

# 5. Deploy to Firebase Hosting
Write-Log "Deploying to Firebase..."
$deployResult = & npx firebase-tools deploy --only hosting 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Log "ERROR: Firebase deploy failed!"
    Write-Log ($deployResult | Out-String)
    exit 1
}
Write-Log "Deployed successfully."
Write-Log "=== Sync done — $($newPosts.Count) new post(s) live ==="
