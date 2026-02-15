// ===================================
// AWS Configuration for JansAarthi
// Main configuration file for all AWS services
// ====================================

// Check if running in browser or Node.js
const isBrowser = typeof window !== 'undefined';

// AWS SDK imports (will be loaded differently in browser vs Node)
let AWS;

if (isBrowser) {
    // Browser environment - using CDN
    AWS = window.AWS;
} else {
    // Node.js environment
    AWS = require('aws-sdk');
}

// AWS Configuration
const AWS_CONFIG = {
    region: 'ap-south-1', // Mumbai region (closest to India)
    cognito: {
        userPoolId: 'ap-south-1_XXXXXXXXX', // To be updated after creation
        clientId: 'XXXXXXXXXXXXXXXXXXXXXXXXXX', // To be updated after creation
        identityPoolId: 'ap-south-1:XXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX'
    },
    credentials: {
        // These will be loaded from environment variables or Cognito Identity Pool
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ''
    }
};

// Configure AWS SDK
if (AWS) {
    AWS.config.update({
        region: AWS_CONFIG.region,
        credentials: new AWS.CognitoIdentityCredentials({
            IdentityPoolId: AWS_CONFIG.cognito.identityPoolId
        })
    });
}

// Service Clients
class AWSServices {
    constructor() {
        this.initialized = false;
        this.clients = {};
    }

    // Initialize all AWS service clients
    async init(credentials) {
        try {
            // Update credentials if provided
            if (credentials) {
                AWS.config.update({
                    region: AWS_CONFIG.region,
                    credentials: credentials
                });
            }

            // Create service clients
            this.clients = {
                dynamodb: new AWS.DynamoDB.DocumentClient(),
                s3: new AWS.S3(),
                lambda: new AWS.Lambda(),
                translate: new AWS.Translate(),
                polly: new AWS.Polly(),
                lexRuntime: new AWS.LexRuntime(),
                rekognition: new AWS.Rekognition(),
                sns: new AWS.SNS(),
                cloudwatch: new AWS.CloudWatch(),
                comprehend: new AWS.Comprehend(),
                cognito: new AWS.CognitoIdentityServiceProvider()
            };

            this.initialized = true;
            console.log('✅ AWS Services initialized successfully');
            return true;
        } catch (error) {
            console.error('❌ AWS initialization failed:', error);
            return false;
        }
    }

    // Get DynamoDB client
    getDynamoDB() {
        if (!this.initialized) this.init();
        return this.clients.dynamodb;
    }

    // Get Cognito client
    getCognito() {
        if (!this.initialized) this.init();
        return this.clients.cognito;
    }

    // Get S3 client
    getS3() {
        if (!this.initialized) this.init();
        return this.clients.s3;
    }

    // Get Lambda client
    getLambda() {
        if (!this.initialized) this.init();
        return this.clients.lambda;
    }

    // Get Translate client
    getTranslate() {
        if (!this.initialized) this.init();
        return this.clients.translate;
    }

    // Get Polly client
    getPolly() {
        if (!this.initialized) this.init();
        return this.clients.polly;
    }

    // Get Lex client
    getLex() {
        if (!this.initialized) this.init();
        return this.clients.lexRuntime;
    }

    // Get Rekognition client
    getRekognition() {
        if (!this.initialized) this.init();
        return this.clients.rekognition;
    }

    // Get SNS client
    getSNS() {
        if (!this.initialized) this.init();
        return this.clients.sns;
    }

    // Get CloudWatch client
    getCloudWatch() {
        if (!this.initialized) this.init();
        return this.clients.cloudwatch;
    }

    // Get Comprehend client
    getComprehend() {
        if (!this.initialized) this.init();
        return this.clients.comprehend;
    }
}

// Table and Bucket names (configured in AWS)
const AWS_RESOURCES = {
    // DynamoDB Tables
    tables: {
        users: 'jansaarthi-users',
        schemes: 'jansaarthi-schemes',
        applications: 'jansaarthi-applications',
        translations: 'jansaarthi-translations-cache'
    },

    // S3 Buckets
    buckets: {
        documents: 'jansaarthi-documents',
        webhost: 'jansaarthi-app-shell',
        audio: 'jansaarthi-audio-cache'
    },

    // API Gateway
    api: {
        baseUrl: 'https://api.jansaarthi.in/prod', // Production endpoint
        endpoints: {
            getSchemes: '/schemes',
            submitApplication: '/applications',
            getUserProfile: '/users/{userId}',
            translate: '/translate',
            generateSpeech: '/speech',
            verifyDocument: '/verify-document'
        }
    },

    // Lambda Functions
    lambdas: {
        getSchemes: 'jansaarthi-getSchemes',
        submitApplication: 'jansaarthi-submitApplication',
        getUserProfile: 'jansaarthi-getUserProfile',
        calculateEligibility: 'jansaarthi-calculateEligibility',
        translateText: 'jansaarthi-translateText',
        generateSpeech: 'jansaarthi-generateSpeech',
        verifyDocument: 'jansaarthi-verifyDocument',
        sendNotification: 'jansaarthi-sendNotification',
        lexFulfillment: 'jansaarthi-lexFulfillment'
    },

    // Lex Bot
    lex: {
        botName: 'JansAarthiAssistant',
        botAlias: 'production'
    },

    // SNS Topics
    sns: {
        applicationUpdates: 'arn:aws:sns:ap-south-1:ACCOUNT_ID:jansaarthi-application-updates'
    }
};

// Export for use in other modules
if (isBrowser) {
    // Browser environment
    window.AWS_CONFIG = AWS_CONFIG;
    window.AWS_RESOURCES = AWS_RESOURCES;
    window.AWSServices = new AWSServices();
} else {
    // Node.js environment
    module.exports = {
        AWS_CONFIG,
        AWS_RESOURCES,
        AWSServices: new AWSServices(),
        AWS
    };
}
