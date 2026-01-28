#!/usr/bin/env bash
# exit on error
set -o errexit

# Install dependencies
pip install -r backend/requirements.txt

# Set PaddlePaddle environment variables
export FLAGS_use_mkldnn=0
export FLAGS_enable_pir_api=1