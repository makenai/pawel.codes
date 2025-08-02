#!/bin/bash

# Development setup and run script for pawel.codes

echo "🖥️  C64 BASIC Development Server"
echo "================================"

# Check Ruby version
echo "Checking Ruby version..."
ruby_version=$(ruby --version)
echo "Ruby: $ruby_version"

# Check if bundler is installed
if ! command -v bundle &> /dev/null; then
    echo "Installing bundler..."
    gem install bundler
fi

# Check if Gemfile exists, if not create it
if [ ! -f "Gemfile" ]; then
    echo "Creating Gemfile..."
    cat > Gemfile << 'EOL'
source "https://rubygems.org"

gem "jekyll", "~> 3.10.0"
gem "jekyll-redirect-from"
gem "webrick" # Required for Ruby 3.0+

# GitHub Pages dependencies
group :jekyll_plugins do
  gem "github-pages", "~> 232"
end
EOL
fi

# Install dependencies
echo "Installing dependencies..."
bundle install

# Create .ruby-version file
echo "3.3.8" > .ruby-version

# Run Jekyll
echo ""
echo "Starting Jekyll server..."
echo "Visit http://localhost:4000"
echo "Press Ctrl+C to stop"
echo ""

bundle exec jekyll serve --host 0.0.0.0