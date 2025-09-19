# Docker Installation Guide

This guide will help you install Docker on various operating systems to run the Survival Probability Predictor application in containers.

## Installing Docker

### Windows

1. Download Docker Desktop for Windows from [Docker's official website](https://www.docker.com/products/docker-desktop)
2. Run the installer and follow the setup instructions
3. Restart your computer if prompted
4. Start Docker Desktop from the Start menu

### macOS

1. Download Docker Desktop for Mac from [Docker's official website](https://www.docker.com/products/docker-desktop)
2. Double-click the downloaded `.dmg` file
3. Drag the Docker icon to the Applications folder
4. Start Docker from the Applications folder

### Linux (Ubuntu/Debian)

1. Update your package index:
   ```bash
   sudo apt-get update
   ```

2. Install packages to allow apt to use a repository over HTTPS:
   ```bash
   sudo apt-get install apt-transport-https ca-certificates curl gnupg lsb-release
   ```

3. Add Docker's official GPG key:
   ```bash
   curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
   ```

4. Add the Docker repository:
   ```bash
   echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
   ```

5. Update your package index again:
   ```bash
   sudo apt-get update
   ```

6. Install Docker Engine:
   ```bash
   sudo apt-get install docker-ce docker-ce-cli containerd.io
   ```

7. Add your user to the docker group to run Docker without sudo:
   ```bash
   sudo usermod -aG docker $USER
   ```

8. Log out and log back in for the group changes to take effect

### Linux (CentOS/RHEL)

1. Install required packages:
   ```bash
   sudo yum install -y yum-utils
   ```

2. Add the Docker repository:
   ```bash
   sudo yum-config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
   ```

3. Install Docker Engine:
   ```bash
   sudo yum install docker-ce docker-ce-cli containerd.io
   ```

4. Start and enable Docker:
   ```bash
   sudo systemctl start docker
   sudo systemctl enable docker
   ```

5. Add your user to the docker group:
   ```bash
   sudo usermod -aG docker $USER
   ```

6. Log out and log back in for the group changes to take effect

## Installing Docker Compose

Docker Compose is included with Docker Desktop for Windows and Mac. For Linux, you need to install it separately:

### Linux

1. Download the current stable release of Docker Compose:
   ```bash
   sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   ```

2. Apply executable permissions:
   ```bash
   sudo chmod +x /usr/local/bin/docker-compose
   ```

3. Create a symbolic link:
   ```bash
   sudo ln -s /usr/local/bin/docker-compose /usr/bin/docker-compose
   ```

4. Verify the installation:
   ```bash
   docker-compose --version
   ```

## Verifying the Installation

After installing Docker, verify that it's working correctly:

1. Start Docker (if not already running)
2. Open a terminal or command prompt
3. Run:
   ```bash
   docker --version
   docker-compose --version
   ```

4. Test Docker with a simple container:
   ```bash
   docker run hello-world
   ```

If Docker is installed correctly, you should see a message confirming that Docker is working properly.

## Troubleshooting

### Permission denied error (Linux)

If you get a "permission denied" error when running Docker commands, make sure your user is added to the docker group and log out/in again.

### Docker daemon not running

If you get an error about the Docker daemon not running:
- On Windows/Mac: Make sure Docker Desktop is running
- On Linux: Start the Docker service with `sudo systemctl start docker`

### Firewall issues

If you have firewall issues, make sure the necessary ports (80, 4200) are open for the application.