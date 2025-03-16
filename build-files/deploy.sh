#!/bin/bash

# Define variables
INSTANCE_CONNECTION="${whitepapers_instance_user}@${whitepapers_instance_ip}"
PORT=5001
REMOTE_PATH="/root/whitepapers/salesman"
KILL_PORT_CMD="if lsof -t -i:${PORT} > /dev/null 2>&1; then kill -9 \$(lsof -t -i:${PORT}); fi"
START_CMD="nohup ./node_modules/vite/bin/vite.js preview --port ${PORT} --host > /dev/null 2>&1 &"
# Copy build files to remote server
scp -i ./build-files/KeyPair-e21d.huawei.pem \
    -o StrictHostKeyChecking=no \
    -r build/* \
    ${INSTANCE_CONNECTION}:${REMOTE_PATH}

# Run commands on remote server
ssh -i ./build-files/KeyPair-e21d.huawei.pem \
    -o StrictHostKeyChecking=no \
    ${INSTANCE_CONNECTION} \
    "cd ${REMOTE_PATH} && npm install && ${KILL_PORT_CMD} && ${START_CMD}" 