#!/bin/bash

# Define variables
INSTANCE_CONNECTION="${whitepapers_instance_user}@${whitepapers_instance_ip}"
PORT=5001

# Copy build files to remote server
scp -i ./KeyPair-e21d.huawei.pem \
    -o StrictHostKeyChecking=no \
    -r build/* \
    ${INSTANCE_CONNECTION}:/root/whitepapers/salesman

# Run commands on remote server
ssh -i ./KeyPair-e21d.huawei.pem \
    -o StrictHostKeyChecking=no \
    ${INSTANCE_CONNECTION} \
    "cd /root/whitepapers/salesman && \
     npm install && \
     kill -9 \$(lsof -t -i:${PORT} 2>/dev/null) || true && \
     nohup ./node_modules/vite/bin/vite.js preview --port ${PORT} > /dev/null 2>&1 &" 