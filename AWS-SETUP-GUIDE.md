# AWS Account Setup Guide for JansAarthi

## Prerequisites Checklist

Before starting AWS integration, ensure you have:

- [ ] Valid email address for AWS account
- [ ] Credit/debit card for account verification (won't be charged if staying in free tier)
- [ ] Phone number for verification
- [ ] Government ID proof (for account verification)

---

## Step 1: Create AWS Account (If Not Already Done)

1. **Go to**: https://aws.amazon.com/
2. Click **"Create an AWS Account"**
3. Fill in:
   - Email address
   - Password
   - AWS account name: "JansAarthi-Hackathon"
4. Choose **Personal** account type
5. Enter billing information (required but won't be charged)
6. Verify phone number via SMS
7. Choose **Basic Support Plan** (Free)
8. Wait for account activation (can take 24 hours)

---

## Step 2: Set Up IAM User (Security Best Practice)

**Never use root account for development!**

1. **Sign in** to AWS Console: https://console.aws.amazon.com/
2. Go to **IAM** service
3. Click **Users** → **Add users**
4. User name: `jansaarthi-dev`
5. Access type: ✅ **Programmatic access** + ✅ **AWS Management Console access**
6. Set password (or auto-generate)
7. Permissions:
   - Attach policies directly:
     - ✅ `AdministratorAccess` (for hackathon development)
     - (In production, use minimal permissions)
8. **Download credentials CSV** - SAVE THIS FILE!

---

## Step 3: Install AWS CLI

### Windows:
```powershell
# Download MSI installer
msiexec.exe /i https://awscli.amazonaws.com/AWSCLIV2.msi

# Verify installation
aws --version
```

### Verify:
```bash
aws --version
# Should output: aws-cli/2.x.x Python/3.x.x Windows/10
```

---

## Step 4: Configure AWS CLI

Run this command and enter your IAM user credentials:

```bash
aws configure
```

**Enter:**
- AWS Access Key ID: [From your downloaded CSV]
- AWS Secret Access Key: [From your downloaded CSV]
- Default region name: `ap-south-1` (Mumbai - closest to India)
- Default output format: `json`

**Test configuration:**
```bash
aws s3 ls
# Should not show errors (might be empty list)
```

---

## Step 5: Install AWS Amplify CLI

```bash
npm install -g @aws-amplify/cli
```

**Configure Amplify:**
```bash
amplify configure
```

This will:
1. Open browser for AWS sign-in
2. Create IAM user for Amplify
3. Set up access keys
4. Configure local profile

---

## Step 6: Set Up Billing Alerts (IMPORTANT!)

**Prevent unexpected charges:**

1. Go to **Billing Dashboard**
2. Click **Budgets** → **Create budget**
3. Budget type: **Cost budget**
4. Budget name: "JansAarthi-Monthly-Budget"
5. Budgeted amount: **$50**
6. Alert threshold: **80%** ($40)
7. Email: [Your email]

---

## Step 7: Enable Required Services

Navigate to each service in AWS Console to enable them:

1. **Amazon DynamoDB** - https://console.aws.amazon.com/dynamodb/
2. **Amazon S3** - https://console.aws.amazon.com/s3/
3. **AWS Lambda** - https://console.aws.amazon.com/lambda/
4. **Amazon API Gateway** - https://console.aws.amazon.com/apigateway/
5. **Amazon Translate** - https://console.aws.amazon.com/translate/
6. **Amazon Polly** - https://console.aws.amazon.com/polly/
7. **Amazon Lex** - https://console.aws.amazon.com/lex/
8. **Amazon Rekognition** - https://console.aws.amazon.com/rekognition/
9. **Amazon SNS** - https://console.aws.amazon.com/sns/
10. **Amazon CloudWatch** - https://console.aws.amazon.com/cloudwatch/

---

## Step 8: Create Project Configuration File

After completing above steps, create `.env` file in your project:

```env
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
AWS_ACCOUNT_ID=your_account_id_here
```

**⚠️ NEVER commit this file to Git!**

Add to `.gitignore`:
```
.env
aws-credentials.csv
```

---

## Step 9: Verify Setup

Run this verification script (I'll create this next):

```bash
node verify-aws-setup.js
```

This will test:
- ✅ AWS credentials valid
- ✅ Can access DynamoDB
- ✅ Can access S3
- ✅ Can invoke Lambda
- ✅ All required services enabled

---

## Troubleshooting

### Issue: "Access Denied" errors
**Solution**: Check IAM permissions, ensure `AdministratorAccess` policy attached

### Issue: "Region not available"
**Solution**: Change region to `us-east-1` if `ap-south-1` doesn't work

### Issue: "Free tier exceeded"
**Solution**: Check billing dashboard, some services have limits

### Issue: "Account not verified"
**Solution**: Wait 24 hours for AWS to verify your account

---

## Free Tier Limits (12 months)

| Service | Free Tier Limit |
|---------|----------------|
| DynamoDB | 25 GB storage, 25 read/write units |
| S3 | 5 GB storage, 20,000 GET, 2,000 PUT |
| Lambda | 1M free requests/month, 400,000 GB-seconds |
| API Gateway | 1M API calls/month |
| Translate | 2M characters/month |
| Polly | 5M characters/month |
| Lex | 10,000 text requests/month |
| Rekognition | 5,000 images/month |
| SNS | 1,000 email, 100 SMS |
| CloudWatch | 10 custom metrics |

**Our estimated usage**: Well within limits for hackathon demo!

---

## Cost Estimation Calculator

Use AWS Pricing Calculator: https://calculator.aws/

**Expected monthly cost for JansAarthi**:
- Development/Testing: **$20-30**
- Hackathon Demo: **$50-100**
- Production (10K users): **$200-300**

---

## Security Best Practices

✅ Never hardcode credentials in code  
✅ Use environment variables  
✅ Enable MFA on root account  
✅ Regularly rotate access keys  
✅ Use IAM roles for Lambda functions  
✅ Enable CloudTrail for audit logging  
✅ Set up billing alerts  

---

## Next Steps After Setup

Once AWS account is configured:

1. ✅ I'll initialize Amplify in the project
2. ✅ Create DynamoDB tables
3. ✅ Set up S3 buckets
4. ✅ Deploy first Lambda function
5. ✅ Test end-to-end flow

---

## Quick Start Checklist

Complete these in order:

- [ ] Create AWS account
- [ ] Create IAM user
- [ ] Install AWS CLI
- [ ] Configure AWS CLI
- [ ] Install Amplify CLI
- [ ] Configure Amplify
- [ ] Set billing alerts
- [ ] Create `.env` file with credentials
- [ ] Run verification script
- [ ] ✅ Ready to code!

---

**Questions or stuck?** Let me know which step you're on and I'll help troubleshoot!
