#!/bin/bash

# Define variables
INSTANCE_CONNECTION="${whitepapers_instance_user}@${whitepapers_instance_ip}"
PORT=5001
REMOTE_PATH="/root/whitepapers/salesman"
SSH_OPTS="-i ./build-files/KeyPair-e21d.huawei.pem -o StrictHostKeyChecking=no"

# Make the script executable locally before transferring
chmod +x build/start.sh

# Copy build files to remote server
scp ${SSH_OPTS} -r build/* ${INSTANCE_CONNECTION}:${REMOTE_PATH}

# Run the start.sh script on the remote server
ssh ${SSH_OPTS} ${INSTANCE_CONNECTION} "cd ${REMOTE_PATH} && ./start.sh" 