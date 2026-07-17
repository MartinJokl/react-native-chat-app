CREATE TABLE "ws_auth_ticket" (
	"id" varchar(24) PRIMARY KEY NOT NULL,
	"userIp" "inet" NOT NULL,
	"expiresAt" timestamp DEFAULT NOW() + '10 seconds'::interval NOT NULL
);
