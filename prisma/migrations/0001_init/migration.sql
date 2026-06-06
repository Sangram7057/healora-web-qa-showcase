CREATE TYPE "UserRole" AS ENUM ('PATIENT', 'CLINICIAN', 'SUPPORT', 'ADMIN', 'MEDICAL_DIRECTOR');
CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'PENDING', 'SUSPENDED');
CREATE TYPE "ServiceMode" AS ENUM ('WELLNESS_ONLY', 'INDIA_CLINICAL_ENABLED', 'UNSUPPORTED_COUNTRY_WAITLIST');
CREATE TYPE "IntakeStatus" AS ENUM ('DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'NEEDS_MORE_INFO', 'CLOSED');
CREATE TYPE "ReviewDecision" AS ENUM ('APPROVED', 'DECLINED', 'NEEDS_MORE_INFO', 'ESCALATE_IN_PERSON');
CREATE TYPE "EncounterStatus" AS ENUM ('OPEN', 'COMPLETED', 'CANCELLED');
CREATE TYPE "PrescriptionStatus" AS ENUM ('DRAFT', 'ISSUED', 'SHARED', 'CANCELLED');
CREATE TYPE "OrderStatus" AS ENUM ('PENDING', 'ACCEPTED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED');
CREATE TYPE "RefillStatus" AS ENUM ('SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'DECLINED');
CREATE TYPE "PriorityLevel" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT');
CREATE TYPE "MessageType" AS ENUM ('SUPPORT', 'CLINICAL', 'SYSTEM');
CREATE TYPE "AIStatus" AS ENUM ('PENDING', 'COMPLETED', 'FAILED');
CREATE TYPE "Severity" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

CREATE TABLE "User" (
  "id" TEXT PRIMARY KEY,
  "email" TEXT UNIQUE,
  "phone" TEXT UNIQUE,
  "role" "UserRole" NOT NULL DEFAULT 'PATIENT',
  "status" "UserStatus" NOT NULL DEFAULT 'PENDING',
  "lastLoginAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "PatientProfile" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL UNIQUE,
  "fullName" TEXT NOT NULL,
  "dateOfBirth" TIMESTAMP(3),
  "sex" TEXT,
  "countryCode" TEXT NOT NULL,
  "stateCode" TEXT,
  "preferredLanguage" TEXT,
  "heightCm" DECIMAL(10,2),
  "weightKg" DECIMAL(10,2),
  "addressLine1" TEXT,
  "addressLine2" TEXT,
  "city" TEXT,
  "postalCode" TEXT,
  "emergencyContactName" TEXT,
  "emergencyContactPhone" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "PatientProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "CountryProfile" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "countryCode" TEXT NOT NULL,
  "stateCode" TEXT,
  "serviceMode" "ServiceMode" NOT NULL,
  "careEligible" BOOLEAN NOT NULL DEFAULT false,
  "reason" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "CountryProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "Consent" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "consentType" TEXT NOT NULL,
  "version" TEXT NOT NULL,
  "accepted" BOOLEAN NOT NULL,
  "acceptedAt" TIMESTAMP(3),
  "ipAddress" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Consent_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "EligibilityResult" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "programType" TEXT NOT NULL,
  "result" TEXT NOT NULL,
  "reason" TEXT,
  "redFlagsJson" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "EligibilityResult_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "Intake" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "status" "IntakeStatus" NOT NULL DEFAULT 'DRAFT',
  "version" INTEGER NOT NULL,
  "completedPercent" INTEGER NOT NULL DEFAULT 0,
  "submittedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Intake_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "IntakeAnswer" (
  "id" TEXT PRIMARY KEY,
  "intakeId" TEXT NOT NULL,
  "section" TEXT NOT NULL,
  "fieldKey" TEXT NOT NULL,
  "fieldValueJson" JSONB NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "IntakeAnswer_intakeId_fkey" FOREIGN KEY ("intakeId") REFERENCES "Intake"("id") ON DELETE CASCADE
);

CREATE TABLE "Condition" (
  "id" TEXT PRIMARY KEY,
  "patientProfileId" TEXT NOT NULL,
  "conditionName" TEXT NOT NULL,
  "status" TEXT,
  "diagnosedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Condition_patientProfileId_fkey" FOREIGN KEY ("patientProfileId") REFERENCES "PatientProfile"("id") ON DELETE CASCADE
);

CREATE TABLE "Medication" (
  "id" TEXT PRIMARY KEY,
  "patientProfileId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "dose" TEXT,
  "frequency" TEXT,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Medication_patientProfileId_fkey" FOREIGN KEY ("patientProfileId") REFERENCES "PatientProfile"("id") ON DELETE CASCADE
);

CREATE TABLE "Allergy" (
  "id" TEXT PRIMARY KEY,
  "patientProfileId" TEXT NOT NULL,
  "allergen" TEXT NOT NULL,
  "reaction" TEXT,
  "severity" "Severity",
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Allergy_patientProfileId_fkey" FOREIGN KEY ("patientProfileId") REFERENCES "PatientProfile"("id") ON DELETE CASCADE
);

CREATE TABLE "UploadedFile" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "fileType" TEXT NOT NULL,
  "storageKey" TEXT NOT NULL,
  "mimeType" TEXT NOT NULL,
  "sourceContext" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "UploadedFile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "AIRun" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "intakeId" TEXT,
  "taskType" TEXT NOT NULL,
  "model" TEXT NOT NULL,
  "promptVersion" TEXT NOT NULL,
  "inputHash" TEXT,
  "outputJson" JSONB,
  "status" "AIStatus" NOT NULL DEFAULT 'PENDING',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AIRun_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE,
  CONSTRAINT "AIRun_intakeId_fkey" FOREIGN KEY ("intakeId") REFERENCES "Intake"("id") ON DELETE SET NULL
);

CREATE TABLE "AIRiskFlag" (
  "id" TEXT PRIMARY KEY,
  "aiRunId" TEXT NOT NULL,
  "flagCode" TEXT NOT NULL,
  "severity" "Severity" NOT NULL,
  "description" TEXT,
  CONSTRAINT "AIRiskFlag_aiRunId_fkey" FOREIGN KEY ("aiRunId") REFERENCES "AIRun"("id") ON DELETE CASCADE
);

CREATE TABLE "ClinicianReview" (
  "id" TEXT PRIMARY KEY,
  "patientId" TEXT NOT NULL,
  "clinicianId" TEXT NOT NULL,
  "intakeId" TEXT,
  "reviewType" TEXT NOT NULL,
  "decision" "ReviewDecision" NOT NULL,
  "notes" TEXT,
  "reviewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ClinicianReview_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "User"("id") ON DELETE CASCADE,
  CONSTRAINT "ClinicianReview_clinicianId_fkey" FOREIGN KEY ("clinicianId") REFERENCES "User"("id") ON DELETE CASCADE,
  CONSTRAINT "ClinicianReview_intakeId_fkey" FOREIGN KEY ("intakeId") REFERENCES "Intake"("id") ON DELETE SET NULL
);

CREATE TABLE "Encounter" (
  "id" TEXT PRIMARY KEY,
  "patientId" TEXT NOT NULL,
  "clinicianId" TEXT NOT NULL,
  "encounterType" TEXT NOT NULL,
  "status" "EncounterStatus" NOT NULL DEFAULT 'OPEN',
  "soapNoteJson" JSONB,
  "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "completedAt" TIMESTAMP(3),
  CONSTRAINT "Encounter_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "User"("id") ON DELETE CASCADE,
  CONSTRAINT "Encounter_clinicianId_fkey" FOREIGN KEY ("clinicianId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "Prescription" (
  "id" TEXT PRIMARY KEY,
  "encounterId" TEXT NOT NULL,
  "patientId" TEXT NOT NULL,
  "clinicianId" TEXT NOT NULL,
  "rxJson" JSONB NOT NULL,
  "pdfKey" TEXT,
  "status" "PrescriptionStatus" NOT NULL DEFAULT 'DRAFT',
  "issuedAt" TIMESTAMP(3),
  CONSTRAINT "Prescription_encounterId_fkey" FOREIGN KEY ("encounterId") REFERENCES "Encounter"("id") ON DELETE CASCADE,
  CONSTRAINT "Prescription_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "User"("id") ON DELETE CASCADE,
  CONSTRAINT "Prescription_clinicianId_fkey" FOREIGN KEY ("clinicianId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "Order" (
  "id" TEXT PRIMARY KEY,
  "prescriptionId" TEXT NOT NULL,
  "patientId" TEXT NOT NULL,
  "pharmacyPartner" TEXT,
  "status" "OrderStatus" NOT NULL DEFAULT 'PENDING',
  "trackingId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Order_prescriptionId_fkey" FOREIGN KEY ("prescriptionId") REFERENCES "Prescription"("id") ON DELETE CASCADE,
  CONSTRAINT "Order_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "RefillRequest" (
  "id" TEXT PRIMARY KEY,
  "patientId" TEXT NOT NULL,
  "prescriptionId" TEXT NOT NULL,
  "status" "RefillStatus" NOT NULL DEFAULT 'SUBMITTED',
  "answersJson" JSONB NOT NULL,
  "reviewId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "RefillRequest_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "User"("id") ON DELETE CASCADE,
  CONSTRAINT "RefillRequest_prescriptionId_fkey" FOREIGN KEY ("prescriptionId") REFERENCES "Prescription"("id") ON DELETE CASCADE,
  CONSTRAINT "RefillRequest_reviewId_fkey" FOREIGN KEY ("reviewId") REFERENCES "ClinicianReview"("id") ON DELETE SET NULL
);

CREATE TABLE "AdverseEvent" (
  "id" TEXT PRIMARY KEY,
  "patientId" TEXT NOT NULL,
  "severity" "Severity" NOT NULL,
  "symptomsJson" JSONB NOT NULL,
  "triageResult" TEXT NOT NULL,
  "escalatedTo" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AdverseEvent_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "Message" (
  "id" TEXT PRIMARY KEY,
  "threadId" TEXT NOT NULL,
  "senderUserId" TEXT NOT NULL,
  "messageType" "MessageType" NOT NULL,
  "body" TEXT NOT NULL,
  "attachmentsJson" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Message_senderUserId_fkey" FOREIGN KEY ("senderUserId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE "SupportTicket" (
  "id" TEXT PRIMARY KEY,
  "patientId" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "priority" "PriorityLevel" NOT NULL DEFAULT 'MEDIUM',
  "status" TEXT NOT NULL,
  "assignedTo" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SupportTicket_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "User"("id") ON DELETE CASCADE,
  CONSTRAINT "SupportTicket_assignedTo_fkey" FOREIGN KEY ("assignedTo") REFERENCES "User"("id") ON DELETE SET NULL
);

CREATE TABLE "AuditLog" (
  "id" TEXT PRIMARY KEY,
  "actorUserId" TEXT,
  "actorRole" "UserRole",
  "entityType" TEXT NOT NULL,
  "entityId" TEXT NOT NULL,
  "action" TEXT NOT NULL,
  "metadataJson" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AuditLog_actorUserId_fkey" FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE SET NULL
);

CREATE TABLE "FeatureFlag" (
  "id" TEXT PRIMARY KEY,
  "key" TEXT NOT NULL UNIQUE,
  "enabled" BOOLEAN NOT NULL DEFAULT false,
  "countryCode" TEXT,
  "roleScope" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX "CountryProfile_userId_countryCode_idx" ON "CountryProfile" ("userId", "countryCode");
CREATE INDEX "Consent_userId_consentType_idx" ON "Consent" ("userId", "consentType");
CREATE INDEX "EligibilityResult_userId_createdAt_idx" ON "EligibilityResult" ("userId", "createdAt");
CREATE INDEX "Intake_userId_status_idx" ON "Intake" ("userId", "status");
CREATE INDEX "IntakeAnswer_intakeId_section_idx" ON "IntakeAnswer" ("intakeId", "section");
CREATE INDEX "UploadedFile_userId_sourceContext_idx" ON "UploadedFile" ("userId", "sourceContext");
CREATE INDEX "AIRun_userId_taskType_createdAt_idx" ON "AIRun" ("userId", "taskType", "createdAt");
CREATE INDEX "Message_threadId_createdAt_idx" ON "Message" ("threadId", "createdAt");
CREATE INDEX "AuditLog_entityType_entityId_createdAt_idx" ON "AuditLog" ("entityType", "entityId", "createdAt");
