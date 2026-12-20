Playwright + Cucumber BDD Automation Framework (TypeScript, Docker & Kubernetes)

An enterprise-grade, containerized end-to-end UI test automation framework built with Playwright, Cucumber (BDD), and TypeScript. Designed using the Page Object Model (POM) pattern and engineered for seamless execution across local environments, Docker containers, GitHub Actions CI/CD, and Kubernetes (K8s) clusters.

Architecture & Execution Flow

<img width="760" height="342" alt="image" src="https://github.com/user-attachments/assets/33c846c5-dc87-4f8d-8422-035fe922186b" />


Tech Stack & Key Engineering Highlights


Layer	Technology / Pattern	Implementation Details
Browser Automation
	Playwright (v1.66+)	Fast, reliable cross-browser automation with auto-waiting and strict assertions.
BDD Framework
	Cucumber.js (Gherkin)	Business-readable .feature files paired with isolated CustomWorld contexts per scenario.
Language
	TypeScript (ES2022)	Strong static typing across Page Objects, step definitions, hooks, and utilities.
Design Pattern
	Page Object Model (POM)	Clean separation of UI locators/actions (src/pages/) from test logic (src/steps/).
Configuration
	config.properties + ConfigReader	Central property-driven configuration with automatic environment variable overrides for CI/CD and K8s.
Containerization
	Docker (node:22-slim)	Lightweight custom image installing only Chromium (--with-deps) to reduce image footprint and pod pull times.
CI/CD Pipeline
	GitHub Actions	Automated Docker image build, containerized test execution, and HTML report artifact upload on push.
Orchestration
	Kubernetes (Job & Secret)	Ephemeral K8s Jobs pulling from Docker Hub, injecting secrets securely, and mounting /dev/shm memory.


Project Structure

<img width="818" height="554" alt="image" src="https://github.com/user-attachments/assets/d5d03093-635e-4c96-896e-039762b8a0e4" />


Key Framework Features

• Isolated Scenario Execution: Every Gherkin scenario runs in a fresh Playwright BrowserContext managed via Cucumber Before/After hooks and CustomWorld, ensuring zero state leakage between tests.
• Automatic Failure Diagnostics: Failed scenarios automatically capture full-page PNG screenshots and embed them directly into reports/cucumber-report.html.
• 12-Factor Environment Overrides: ConfigReader reads default settings from config.properties locally, while seamlessly allowing Docker -e flags and Kubernetes Secret environment variables to override values at runtime without code changes.
• Container Stability Engineering: Configured --ipc=host in Docker and an in-memory emptyDir volume mounted at /dev/shm in Kubernetes to prevent Chromium shared-memory crashes inside Linux containers.

How to Run


1. Run Locally (Node.js)

bash
# Clone the repository
git clone https://github.com
cd playwright-cucumber-k8s-framework

# Install dependencies & Chromium
npm install
npx playwright install chromium

# Execute Cucumber BDD suite
npm test
Use code with caution.
View the generated report at reports/cucumber-report.html.

2. Run via Docker

bash
# Build the optimized Docker image
docker build -t cucumber-playwright-bdd:latest .

# Run tests inside the container and export the HTML report locally
docker run --rm \
  --ipc=host \
  -e HEADLESS=true \
  -e BASE_URL=https://saucedemo.com \
  -e STANDARD_USER=standard_user \
  -e PASSWORD=secret_sauce \
  -v "$(pwd)/reports:/app/reports" \
  cucumber-playwright-bdd:latest
Use code with caution.

3. Run on Kubernetes (K8s)

Ensure a Kubernetes cluster (Docker Desktop K8s, Minikube, or EKS/GKE) is active and kubectl is configured:
bash
# 1. Apply test credentials as a Kubernetes Secret
kubectl apply -f k8s/secret.yaml

# 2. Launch the Kubernetes Test Job
kubectl apply -f k8s/test-job.yaml

# 3. Monitor pod execution
kubectl get pods -w

# 4. View Cucumber test logs from the completed pod
kubectl logs job/cucumber-playwright-job

# 5. Clean up the completed Job
kubectl delete job cucumber-playwright-job
Use code with caution.

Future Enhancements

• Parallel Execution / Sharding: Scale test execution horizontally across multiple Kubernetes Pods using Cucumber --parallel workers.
• API + UI Hybrid Testing: Integrate Playwright's APIRequestContext for fast test data setup and teardown.
• Allure Reporting: Publish historical test trend dashboards via GitHub Pages.
