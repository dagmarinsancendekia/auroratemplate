# Aurora Template - Automatic Image Downloader
# This script downloads beautiful Aurora-themed images for your portfolio

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "    Aurora Image Downloader" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Ensure we're in the correct directory
Set-Location "D:\website template\Aurora"

# Create directories if they don't exist
if (!(Test-Path "images")) { New-Item -ItemType Directory -Path "images" }
if (!(Test-Path "images\portfolio")) { New-Item -ItemType Directory -Path "images\portfolio" }
if (!(Test-Path "images\blog")) { New-Item -ItemType Directory -Path "images\blog" }

Write-Host "Downloading Aurora-themed images..." -ForegroundColor Yellow
Write-Host ""

# Define image URLs and filenames
$images = @{
    "images\profile.jpg" = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    "images\portfolio\portfolio-1.jpg" = "https://images.unsplash.com/photo-1531266752426-aad472b5146d?w=800&h=600&fit=crop"
    "images\portfolio\portfolio-2.jpg" = "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop"
    "images\portfolio\portfolio-3.jpg" = "https://images.unsplash.com/photo-1514905552197-0610a4d8fd73?w=800&h=600&fit=crop"
    "images\portfolio\portfolio-4.jpg" = "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop"
    "images\portfolio\portfolio-5.jpg" = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
    "images\portfolio\portfolio-6.jpg" = "https://images.unsplash.com/photo-1558618666-fdcd910c4206?w=800&h=600&fit=crop"
    "images\blog\blog-1.jpg" = "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=450&fit=crop"
    "images\blog\blog-2.jpg" = "https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=800&h=450&fit=crop"
    "images\blog\blog-3.jpg" = "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop"
}

# Download each image
foreach ($file in $images.GetEnumerator()) {
    $filename = $file.Key
    $url = $file.Value
    
    Write-Host "Downloading: $filename" -ForegroundColor Green
    
    try {
        Invoke-WebRequest -Uri $url -OutFile $filename -ErrorAction Stop
        Write-Host "✓ Success: $filename" -ForegroundColor Green
    }
    catch {
        Write-Host "✗ Failed: $filename" -ForegroundColor Red
        Write-Host "  Error: $($_.Exception.Message)" -ForegroundColor Red
    }
    
    Start-Sleep -Milliseconds 500  # Be nice to the server
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Download Complete!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Update HTML to use local images
Write-Host "Updating HTML to use local images..." -ForegroundColor Yellow

$htmlContent = Get-Content "index.html" -Raw

# Replace placeholder URLs with local paths
$replacements = @{
    'https://picsum.photos/800/600\?random=1' = 'images/portfolio/portfolio-1.jpg'
    'https://picsum.photos/800/600\?random=2' = 'images/portfolio/portfolio-2.jpg'
    'https://picsum.photos/800/600\?random=3' = 'images/portfolio/portfolio-3.jpg'
    'https://picsum.photos/800/600\?random=4' = 'images/portfolio/portfolio-4.jpg'
    'https://picsum.photos/800/600\?random=5' = 'images/portfolio/portfolio-5.jpg'
    'https://picsum.photos/800/600\?random=6' = 'images/portfolio/portfolio-6.jpg'
    'https://picsum.photos/400/400\?random=7' = 'images/profile.jpg'
    'https://picsum.photos/800/450\?random=8' = 'images/blog/blog-1.jpg'
    'https://picsum.photos/800/450\?random=9' = 'images/blog/blog-2.jpg'
    'https://picsum.photos/800/450\?random=10' = 'images/blog/blog-3.jpg'
}

foreach ($replacement in $replacements.GetEnumerator()) {
    $htmlContent = $htmlContent -replace $replacement.Key, $replacement.Value
}

# Save updated HTML
$htmlContent | Set-Content "index.html" -Encoding UTF8

Write-Host "✓ HTML updated successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Your Aurora template is now complete with beautiful images!" -ForegroundColor Cyan
Write-Host "Open index.html to see your stunning portfolio!" -ForegroundColor Cyan
Write-Host ""

# Offer to open the website
$open = Read-Host "Would you like to open the website now? (y/n)"
if ($open -eq "y" -or $open -eq "Y") {
    Start-Process "index.html"
    Write-Host "Website opened in your default browser!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Aurora Template Setup Complete! 🌟" -ForegroundColor Magenta
pause