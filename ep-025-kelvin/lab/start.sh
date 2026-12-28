cat > box.sculta <<'EOF'
base = extrude2d(offset2d([(0,0),(44,0),(44,26),(0,26)], 3, join="round"), 0, 9)
  | cut(extrude2d(offset2d([(0,0),(44,0),(44,26),(0,26)], 0.6, join="round"), 2, 10))
  | cut(box(6, 12.8, 7, at=(-2, 13, 8)))
EOF
npx -y sculta-3d@0.5.1 eval --unit mm --strict --out box.3mf box.sculta
