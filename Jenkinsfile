pipeline {
  agent any
  stages {
    stage('API') { steps { dir('api/workorder-service') { sh 'mvn -B test' } } }
    stage('Parts') { steps { dir('services/parts-service') { sh 'pip install -r requirements.txt && pytest -q' } } }
    stage('UI') { steps { dir('ui') { sh 'npm ci && npm run typecheck' } } }
  }
}
