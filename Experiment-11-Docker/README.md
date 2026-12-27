
Experiment 11: Docker

Aim
To containerize a web application using Docker.

Tools Required
- Docker Desktop
- VS Code
- Nginx

Procedure
1. Created an index.html file.
2. Created a Dockerfile using the Nginx base image.
3. Built the Docker image using:
   docker build -t my-docker-app .
4. Ran the Docker container using:
   docker run -d -p 8080:80 --name my-container my-docker-app
5. Opened http://localhost:8080 in the browser.

 Result
Successfully created and ran a Docker container hosting a web page.
