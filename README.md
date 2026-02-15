# 🇮🇳 JANSAARTHI — Empowering Citizens through AI-Native Public Welfare

**JANSAARTHI** is a production-grade, cloud-native civic intelligence platform designed to bridge the gap between Indian citizens and complex government welfare schemes. Using a modern serverless architecture on AWS, it provides personalized recommendations, AI-powered assistance, and real-time tracking.

---

## 🏗️ Technical Architecture

JANSAARTHI follows a strictly serverless, event-driven architecture designed for high availability and zero management overhead.

```mermaid
graph TD
    Client[Web Browser / Mobile App] --> CF[Amazon CloudFront]
    CF --> S3[Amazon S3 Static Hosting]
    Client --> Cog[Amazon Cognito - Auth]
    Client --> AGW[Amazon API Gateway]
    
    subgraph "Compute Layer (AWS Lambda)"
        AGW --> L1[Get Schemes]
        AGW --> L2[Submit Application]
        AGW --> L3[AI Assistant - Bedrock]
        AGW --> L4[Analytics Aggregator]
    end
    
    subgraph "Data & AI Layer"
        L1 & L2 & L4 --> DDB[(Amazon DynamoDB)]
        L3 --> Bedrock[Amazon Bedrock - Claude 3 Haiku]
        L2 --> SNS[Amazon SNS - SMS Alerts]
    end
    
    subgraph "Monitoring & DevOps"
        L1 & L2 & L3 & L4 --> CW[Amazon CloudWatch]
        GH[GitHub Actions] --> S3 & L1 & L2 & L3 & L4
    end
```

---

## 🚀 Key Features

- **🧠 AI Recommendation Engine**: Matches users to schemes based on eligibility score and interests.
- **💬 Bedrock AI Chatbot**: Real-time assistance powered by Amazon Bedrock (Claude 3 Haiku).
- **🔒 Secure Auth**: Enterprise-grade authentication using Amazon Cognito.
- **📊 Admin Insights**: Real-time usage analytics and CloudWatch dashboards.
- **📱 Multilingual & Voice**: Support for regional languages and voice search for accessibility.
- **📩 SNS Notifications**: Instant SMS updates for application status.

---

## 🔒 Security Design

JANSAARTHI implements a **Zero Trust** security model:
- **Least Privilege**: Every Lambda function has a dedicated IAM role with access restricted to only the necessary DynamoDB tables.
- **Data Protection**: All API endpoints are protected by Cognito Authorizers (JWT).
- **Secret Management**: No hardcoded keys; configuration is managed via environment variables and Terraform.
- **Encryption**: HTTPS enforced via CloudFront; data at rest encrypted in DynamoDB.

---

## 🛠️ Deployment (IaC)

Deploy the entire infrastructure in **under 5 minutes** using Terraform:

```bash
cd terraform
terraform init
terraform apply -auto-approve
```

**Requirements:**
- AWS CLI configured with admin permissions.
- Terraform v1.5+.
- Node.js 18+ (for Lambda packaging).

---

## 💰 Cost Model (Production Estimate)

| Service | Tier | Estimated Monthly Cost |
| :--- | :--- | :--- |
| **AWS Lambda** | 1M Requests/mo | ₹0 (Always free tier) |
| **DynamoDB** | On-Demand | ₹0.20 per GB / ₹0.10 per 1M RCU |
| **Amazon S3** | 5GB Storage | ₹20.00 |
| **CloudFront** | 50GB Data Transfer | ₹0 (Free tier) |
| **Cognito** | 50K MAUs | ₹0 (Free tier) |
| **Bedrock** | 1000 Queries | ₹80.00 (Haiku model) |
| **TOTAL** | **Enterprise Ready** | **< ₹150 / month** |

---

## 🗺️ Roadmap

- [ ] **Phase 9**: Integration with Digilocker for automatic document verification.
- [ ] **Phase 10**: WhatsApp bot integration for scheme notifications.
- [ ] **Phase 11**: Predictive analytics for future scheme demand.

---

## 👨‍💻 Developed By

**[Your Name/Team]**
*Empowering India through Digital Transformation.*
