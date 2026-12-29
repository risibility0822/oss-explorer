cat > shops.csv <<'EOF'
name,city,lat,lon
Blue Door Bakery,Taipei,25.0330,121.5654
Harbor Books,Keelung,25.1283,121.7419
EOF
tachyon build --txt shops.csv --cc tw --out shops
tachyon query --data shops "Harbr Boks"
