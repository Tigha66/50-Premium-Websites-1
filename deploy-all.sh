#!/bin/bash

# Deploy all 50 restaurant websites to here.now
# This script deploys each restaurant directory to here.now and saves the URLs

PUBLISH_SCRIPT="/home/daytona/.claude/skills/here-now/scripts/publish.sh"
RESTAURANTS_DIR="/home/daytona/project/restaurants"
OUTPUT_FILE="/home/daytona/project/deployed-urls.json"

# Initialize output JSON
echo "{" > "$OUTPUT_FILE"
echo '  "deployments": [' >> "$OUTPUT_FILE"

first=true
count=0

# Change to restaurants directory for relative paths
cd "$RESTAURANTS_DIR"

for dir in */; do
    if [ -d "$dir" ]; then
        slug=$(basename "$dir")
        count=$((count + 1))

        echo "[$count/50] Deploying: $slug"

        # Deploy using relative path from restaurants directory
        output=$("$PUBLISH_SCRIPT" "./$slug" --client claude-code 2>&1)

        # Extract the URL from output
        url=$(echo "$output" | grep -oE 'https://[a-z0-9-]+\.here\.now/?')

        if [ -n "$url" ]; then
            echo "    -> $url"

            if [ "$first" = true ]; then
                first=false
            else
                echo ',' >> "$OUTPUT_FILE"
            fi

            echo "    {\"slug\": \"$slug\", \"url\": \"$url\"}" >> "$OUTPUT_FILE"
        else
            echo "    -> ERROR: Could not get URL"
            echo "    Output: $output" | head -3
        fi

        # Small delay to avoid rate limiting
        sleep 0.3
    fi
done

echo '' >> "$OUTPUT_FILE"
echo '  ]' >> "$OUTPUT_FILE"
echo '}' >> "$OUTPUT_FILE"

echo ""
echo "Deployment complete! URLs saved to $OUTPUT_FILE"
echo "Total deployed: $count"
