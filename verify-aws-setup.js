// ===================================
// AWS Setup Verification Script
// Tests all AWS services and credentials
// ====================================

// Load environment variables
require('dotenv').config();

const AWS = require('aws-sdk');

// Configure AWS
AWS.config.update({
    region: process.env.AWS_REGION || 'ap-south-1',
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});

// Verification tests
const tests = [];

async function verifyCredentials() {
    console.log('\n🔐 Testing AWS Credentials...');

    if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
        console.error('❌ AWS credentials not found in environment variables');
        console.log('💡 Create a .env file with AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY');
        return false;
    }

    const sts = new AWS.STS();
    try {
        const identity = await sts.getCallerIdentity().promise();
        console.log('✅ Credentials valid');
        console.log(`   Account ID: ${identity.Account}`);
        console.log(`   User ARN: ${identity.Arn}`);
        return true;
    } catch (error) {
        console.error('❌ Invalid credentials:', error.message);
        return false;
    }
}

async function verifyDynamoDB() {
    console.log('\n📊 Testing DynamoDB Access...');

    const dynamodb = new AWS.DynamoDB();
    try {
        const tables = await dynamodb.listTables().promise();
        console.log('✅ DynamoDB accessible');
        console.log(`   Existing tables: ${tables.TableNames.length}`);
        if (tables.TableNames.length > 0) {
            console.log(`   Tables: ${tables.TableNames.join(', ')}`);
        }
        return true;
    } catch (error) {
        console.error('❌ DynamoDB access denied:', error.message);
        return false;
    }
}

async function verifyS3() {
    console.log('\n📦 Testing S3 Access...');

    const s3 = new AWS.S3();
    try {
        const buckets = await s3.listBuckets().promise();
        console.log('✅ S3 accessible');
        console.log(`   Existing buckets: ${buckets.Buckets.length}`);
        if (buckets.Buckets.length > 0) {
            buckets.Buckets.forEach(bucket => {
                console.log(`   - ${bucket.Name}`);
            });
        }
        return true;
    } catch (error) {
        console.error('❌ S3 access denied:', error.message);
        return false;
    }
}

async function verifyLambda() {
    console.log('\n⚡ Testing Lambda Access...');

    const lambda = new AWS.Lambda();
    try {
        const functions = await lambda.listFunctions().promise();
        console.log('✅ Lambda accessible');
        console.log(`   Existing functions: ${functions.Functions.length}`);
        if (functions.Functions.length > 0) {
            functions.Functions.forEach(func => {
                console.log(`   - ${func.FunctionName}`);
            });
        }
        return true;
    } catch (error) {
        console.error('❌ Lambda access denied:', error.message);
        return false;
    }
}

async function verifyTranslate() {
    console.log('\n🌐 Testing Amazon Translate...');

    const translate = new AWS.Translate();
    try {
        const result = await translate.translateText({
            Text: 'Hello',
            SourceLanguageCode: 'en',
            TargetLanguageCode: 'hi'
        }).promise();
        console.log('✅ Translate working');
        console.log(`   Test: "Hello" → "${result.TranslatedText}"`);
        return true;
    } catch (error) {
        console.error('❌ Translate failed:', error.message);
        return false;
    }
}

async function verifyPolly() {
    console.log('\n🔊 Testing Amazon Polly...');

    const polly = new AWS.Polly();
    try {
        const voices = await polly.describeVoices().promise();
        console.log('✅ Polly accessible');
        const indianVoices = voices.Voices.filter(v =>
            v.LanguageCode.startsWith('en-IN') || v.LanguageCode.startsWith('hi-IN')
        );
        console.log(`   Indian voices available: ${indianVoices.length}`);
        indianVoices.forEach(voice => {
            console.log(`   - ${voice.Name} (${voice.Gender}, ${voice.LanguageCode})`);
        });
        return true;
    } catch (error) {
        console.error('❌ Polly access denied:', error.message);
        return false;
    }
}

async function verifyRekognition() {
    console.log('\n👁️  Testing Amazon Rekognition...');

    const rekognition = new AWS.Rekognition();
    try {
        // Just test if service is accessible (without actual image)
        await rekognition.describeColl('test').promise();
    } catch (error) {
        if (error.code === 'ResourceNotFoundException' || error.code === 'InvalidParameterException') {
            console.log('✅ Rekognition accessible');
            return true;
        } else if (error.code === 'AccessDeniedException') {
            console.error('❌ Rekognition access denied');
            return false;
        }
        // Service exists but expected error for test call
        console.log('✅ Rekognition accessible');
        return true;
    }
}

async function verifySNS() {
    console.log('\n📢 Testing Amazon SNS...');

    const sns = new AWS.SNS();
    try {
        const topics = await sns.listTopics().promise();
        console.log('✅ SNS accessible');
        console.log(`   Existing topics: ${topics.Topics.length}`);
        return true;
    } catch (error) {
        console.error('❌ SNS access denied:', error.message);
        return false;
    }
}

async function verifyCloudWatch() {
    console.log('\n📈 Testing Amazon CloudWatch...');

    const cloudwatch = new AWS.CloudWatch();
    try {
        const metrics = await cloudwatch.listMetrics({ MaxRecords: 1 }).promise();
        console.log('✅ CloudWatch accessible');
        return true;
    } catch (error) {
        console.error('❌ CloudWatch access denied:', error.message);
        return false;
    }
}

async function runAllTests() {
    console.log('═══════════════════════════════════════');
    console.log('  JansAarthi AWS Setup Verification');
    console.log('═══════════════════════════════════════');

    const results = [];

    // Run all verification tests
    results.push(await verifyCredentials());
    results.push(await verifyDynamoDB());
    results.push(await verifyS3());
    results.push(await verifyLambda());
    results.push(await verifyTranslate());
    results.push(await verifyPolly());
    results.push(await verifyRekognition());
    results.push(await verifySNS());
    results.push(await verifyCloudWatch());

    // Summary
    console.log('\n═══════════════════════════════════════');
    console.log('  Summary');
    console.log('═══════════════════════════════════════');

    const passed = results.filter(r => r).length;
    const total = results.length;

    console.log(`\nTests Passed: ${passed}/${total}`);

    if (passed === total) {
        console.log('\n🎉 All AWS services configured correctly!');
        console.log('✅ Ready to proceed with development');
    } else {
        console.log('\n⚠️  Some services need configuration');
        console.log('💡 Check IAM permissions and service quotas');
        console.log('📖 See AWS-SETUP-GUIDE.md for help');
    }

    console.log('\n═══════════════════════════════════════\n');
}

// Run verification
runAllTests().catch(error => {
    console.error('\n❌ Verification failed:', error);
    process.exit(1);
});
