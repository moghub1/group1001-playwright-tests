pipeline {
  agent any

  environment {
    EMAIL_RECIPIENTS = "${EMAIL_RECIPIENTS}"
    TEAMS_WEBHOOK_URL = "${TEAMS_WEBHOOK_URL}"
  }

  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Install')  { steps { sh 'npm ci' } }
    stage('Test')     { steps { sh 'npm run test:headless' } }
  }

  post {
    always {
      archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
      script {
        def status = currentBuild.currentResult
        def msg = "${env.JOB_NAME} #${env.BUILD_NUMBER}: ${status} - ${env.BUILD_URL}"

        // Email: prefer emailext when available, fall back to mail
        if (env.EMAIL_RECIPIENTS) {
          try { emailext to: env.EMAIL_RECIPIENTS, subject: msg, body: msg } catch(e) { mail to: env.EMAIL_RECIPIENTS, subject: msg, body: msg }
        }

        // Teams: post simple text card to webhook (set TEAMS_WEBHOOK_URL in job credentials or env)
        if (env.TEAMS_WEBHOOK_URL) {
          sh """curl -s -H 'Content-Type: application/json' -d '{"text":"${msg}"}' ${env.TEAMS_WEBHOOK_URL} || true"""
        }
      }
    }
  }
}
