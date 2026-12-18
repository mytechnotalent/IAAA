#!/usr/bin/env bash
echo "Node: $(node --version)"
echo "npm: $(npm --version)"
echo "git: $(git --version)"
echo "pi: $(pi --version 2>/dev/null || echo 'not found')"
