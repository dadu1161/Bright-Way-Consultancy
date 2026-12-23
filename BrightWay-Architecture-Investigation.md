BrightWay-Architecture-Investigation.md



BrightWay Global — Read-Only Codebase Investigation
Investigation scope: Bright-Way-Consultancy
Repository state: Branch phase-0/m0-env-setup, also at commit dd8a7b9
Verification: Source, Git history, and working-tree differences were inspected. No files or Git state were modified.

1. Executive Summary
BrightWay is a partially implemented student study-abroad portal.

What exists
React/Vite public website
Express/TypeScript/MongoDB API
JWT authentication
Student registration and login
Student-only self-registration
Protected application submission and application listing
Public “request a call”/booking form
Static study-abroad program catalog
Admin-protected CRUD APIs for services, blogs, destinations, and pages
A basic database-backed booking/application model
A role system containing student, staff, and admin
Unit-level backend tests for configuration, JWT, CORS, errors, and roles
What is missing or disconnected
Staff/admin frontend
Role-aware frontend navigation
Document uploads
Counselor workflow
Application status update API
Booking/admin management API
Real backend-backed program catalog
Payments
Notifications and email
Password recovery
Student profile management
AI assistance
Working application submission from the current frontend
A complete, reliable test suite
The strongest implemented vertical flow is:

Register → Login → Receive JWT → List owned applications

The application wizard UI is implemented, but its current FormData multipart request is incompatible with the backend, which accepts only JSON through express.json() and has no multipart/file parser.

The most mature backend area is authentication and role enforcement. The application and booking flows are simpler but usable in separate portions.

2. What BrightWay Is Supposed to Be
The intended product direction is a digital study-abroad consultancy platform for:

Students discovering programs and destinations
Students submitting consultation/application requests
Counselors managing student applications
Staff viewing and updating application progress
Administrators managing website content and users
Optional future AI assistance
Optional future payment processing
Secure management of sensitive student documents
These are product intentions, not proof of implementation.

Only the student-facing portal and basic consultation/application workflows have actual code.

3. What BrightWay Actually Implements
Verified public website
Home
Study programs catalog
Request-a-call form
Login and registration
Legal information
404 page
Verified student features
Local browser session state
JWT login
Registration
Protected application submission route
Application dashboard
Static application draft persistence
Verified backend features
MongoDB connection
User registration/login
JWT verification
Role retrieval and enforcement
Student-owned application creation/listing
Public booking creation
Public legacy/testimonial/team/video endpoints
Admin CRUD APIs for several content types
Explicit role hierarchy
Not verified operationally
MongoDB-dependent flows were not executed.
End-to-end browser/network behavior was not executed.
Frontend build and backend tests were not run.
No live server or deployed environment was inspected.
4. Technology Stack
Area	Technology
Frontend	React 18, React Router 6, Axios
Frontend build	Vite 7
Styling	Tailwind CSS 3, PostCSS, Autoprefixer
Backend	Node.js, Express 4
Backend language	TypeScript 5
Database	MongoDB
ODM	Mongoose 9
Authentication	JSON Web Tokens
Password security	bcryptjs, 12 salt rounds
Configuration	dotenv
CORS	cors middleware
Validation	Mongoose plus controller checks
Testing	Jest, ts-jest, Supertest
File integration	Cloudinary package/config only
Legacy deployment artifacts	Vercel-related frontend configuration
Root package
The root package.json delegates frontend and backend commands:

dev
dev:frontend
dev:backend
build
It also includes cloudinary independently from the backend package.

5. Complete Repository Structure
Bright-Way-Consultancy/
├── package.json
├── package-lock.json
├── README.md
├── Brightway-backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── README.md
│   ├── src/
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── services/
│   │   └── utils/
│   └── tests/
│       ├── m1/
│       └── m2/
└── Brightway-frontend/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── api/
        ├── auth/
        ├── data/
        ├── layouts/
        ├── lib/
        ├── pages/
        └── ui/

Important entry points
Frontend: main.jsx
Frontend route registry: App.jsx
Backend: server.ts
Express setup: app.ts
6. Latest Development Changes
Current Git state
Active branch: phase-0/m0-env-setup
Local HEAD: dd8a7b9
HEAD is also present on main and origin/main
The repository has extensive working-tree modifications and deletions
Therefore, the latest commit and current source differ substantially.

Latest commit: dd8a7b9 — major frontend changes
Significant commit changes include:

Expanded frontend pages and components
Added static program catalog data
Added application, login, and registration pages
Added multiple dashboard-oriented components
Added application submission backend route/model changes
Added legacy controller/routes
Deleted ApplicationStatus.jsx
Modified package dependencies and lockfiles
Added dashboard, drag-drop, notification, timeline, filter, and comparison components
Backend changes introduced in that commit
Added application route and controller functionality
Expanded the application schema
Added legacy testimonial/team/video/comment endpoints
Modified authentication middleware
Added Cloudinary dependency
The application route and model were introduced, but document upload support was not included.

Current post-commit working-tree changes
The working tree has replaced much of the old frontend implementation.

Current changes include:

Removal of old assets and components
Removal of old routing/store implementations
Replacement of App.jsx and main.jsx
Addition of a new API/auth/layout/UI structure
Backend replacement of old JWT/admin behavior with:
environment validation
database-backed role checks
explicit CORS configuration
centralized error handling
role middleware
Removal of verifyAdmin.ts
Addition of tests and environment utilities
Addition of requireRole.ts
Addition of env.ts
Addition of Cloudinary configuration support
Potential regressions
Many old frontend components were deleted but were still present in commit dd8a7b9.
The current frontend is smaller and cleaner, but the old pages and assets are no longer available.
Legacy backend README and route tests are now outdated.
The application package uses FormData, while the backend currently does not.
The working tree appears to be an environment/setup and role-hardening phase rather than one fully connected feature release.
7. Frontend Architecture
Initialization
src/main.jsx creates:
StrictMode
└── BrowserRouter
    └── AuthProvider
        └── App


The AuthProvider initializes authentication from local storage.

Routing
src/App.jsx defines:

Route	Component	Protected
/	HomePage	No
/login	LoginPage	No
/register	RegisterPage	No
/legal	LegalPage	No
/programs	ProgramsPage	No
/request-call	RequestCallPage	No
/dashboard	DashboardPage	Yes
/apply	ApplyPage	Yes
*	NotFoundPage	No
Layout hierarchy
AppLayout.jsx provides:

Header
Optional portal sidebar
Main content outlet
Footer
Skip-to-content link
Mobile navigation
Authentication-aware controls
The portal sidebar is shown for signed-in users regardless of whether the page is /dashboard, /apply, /programs, or /request-call.

State management
No Redux or Zustand store is used.

Sources of state:

React Context for authentication
useState for pages/forms
URLSearchParams for catalog filters
localStorage for token, email, and application draft
Local-storage keys:

bw_token
bw_email
bw_apply_draft
API client
src/api/client.js creates one Axios instance:

Default base URL: http://localhost:5000/api
Optional override: VITE_API_URL
Adds bearer tokens automatically
Clears authentication state on protected 401 responses
Dispatches bw-session-expired
No timeout, retry, cancellation, or upload progress is configured.

Authentication state
AuthContext.jsx exposes:

isSignedIn
email
sessionExpired
signIn
signUp
signOut
It does not store or expose the user role.

A token alone causes isSignedIn = true; the frontend does not call /api/auth/me at startup.

Forms and validation
Frontend validation exists for:

Login required fields
Registration email/password
Request-call name/email/phone
Step-by-step application validation
CGPA numeric value
Native browser validation is mostly disabled with noValidate, placing validation entirely in React functions.

Loading and error states
Implemented:

Login/register busy states
Request-call success state
Application wizard busy/error state
Dashboard loading/error/retry/empty states
Shared spinner and notice components
Missing:

Global error boundary
Global loading boundary
Request cancellation
Request timeout
Offline handling
Data refresh after application submission
Startup token validation
Page map
Page	Responsibility	Calls
HomePage	Static marketing content	None
ProgramsPage	Static filterable catalog	Local program data
RequestCallPage	Consultation booking form	POST /bookings
LoginPage	Email/password login	POST /auth/login
RegisterPage	Student registration	Register, then login
DashboardPage	Applications list	GET /applications
ApplyPage	Multi-step application wizard	POST /applications
LegalPage	Static terms/privacy	None
NotFoundPage	Fallback page	None
Static or mock data
Program catalog is entirely local.
Home-page service/destination content is hard-coded.
Application-status illustration is explicitly labelled as illustrative.
Fees, requirements, and deadlines are not verified against a backend.
Disconnected frontend components
The current source no longer contains these components:

Old dashboard card/timeline/document center components
Old header/footer components
Program filters/cards
Notifications
Drag-drop file components
Blog, destination, and service components
They remain references in Git history but are absent from the current working tree.

8. Backend Architecture
Startup lifecycle
server.ts
→ getConfig()
→ configureCloudinary()
→ connectToDB()
→ createApp()
→ listen on configured port

MongoDB must connect before the HTTP server starts.

Configuration
config/env.ts validates:

MONGO_URI
JWT_SECRET, minimum 32 characters
CLIENT_ORIGIN
Optional PORT
Optional Cloudinary variables
A wildcard CORS origin is rejected.

No .env.example exists in the current repository.

Express middleware order
CORS
→ JSON parser
→ Cookie parser
→ /api/auth routes
→ /api general routes
→ 404 handler
→ Error handler

CORS uses an explicit origin allowlist and credentials: false.

Cookie parsing is enabled, but authentication is entirely bearer-token based.

Route registration
routes/index.ts mounts:

/services
/blogs
/news
/destinations
/pages
/bookings
/applications
/testimonials
/get_teams
/get_video
/comments
Auth routes are mounted separately at /api/auth.

Controllers
Controllers perform HTTP parsing and database operations:

authController.ts
applyController.ts
bookingsController.ts
servicesController.ts
blogsController.ts
destinationsController.ts
pagesController.ts
legacyController.ts
There is no separate service/business-logic layer for most features.

Database service
services/dbService.ts duplicates MongoDB connection logic.

It is not used by the current startup process, which calls connectToDB() from config/index.ts instead.

Validation
Only basic controller checks are used across many routes.

utils/validators.ts contains reusable Express Validator chains for services, blogs, destinations, and pages, but none are mounted by any route.

The service validator also mismatches the model: it expects name, while the model requires title.

9. Frontend/Backend Integration Matrix
Feature	Frontend	API	Backend	Database	Status
Registration	RegisterPage	POST /auth/register, then login	authController.registerUser	User	PARTIAL
Login	LoginPage	POST /auth/login	authController.loginUser	User	COMPLETE
Session identity	Local token/email	/auth/me unused	getMe exists	User	PARTIAL
Request call	RequestCallPage	POST /bookings	createBooking	Booking	COMPLETE
Program catalog	ProgramsPage	None	No catalog route	No matching model	DISCONNECTED
Application submission	ApplyPage	POST /applications	createApplication	Applying	PARTIAL/BROKEN
Application list	DashboardPage	GET /applications	getUserApplications	Applying	COMPLETE
Application status	Dashboard fields	GET only	Status is stored, no update route	Applying.status	PARTIAL
Services	None	Existing CRUD routes unused	CRUD controllers	Service	DISCONNECTED
Blogs/news	None	Existing CRUD routes unused	CRUD controllers	Blog	DISCONNECTED
Destinations	None	Existing CRUD routes unused	CRUD controllers	Destination	DISCONNECTED
CMS pages	None	Existing CRUD routes unused	CRUD controllers	Page	DISCONNECTED
Legacy content	None	Existing public routes unused	Static/booking controller	Booking for comments	DISCONNECTED
Documents	None	None	Schema fields only	No upload storage	MISSING
Admin dashboard	None	Admin CRUD exists	Role middleware	Multiple collections	MISSING
Payments	None	None	None	None	MISSING
Critical application mismatch
Content-Type: multipart/form-data
The frontend sends:


via:
const body = new FormData();

The backend:

Uses express.json()
Has no multer
Has no URL-encoded parser beyond Express defaults
Reads req.body.fullName, req.body.email, and other fields
Even the actual JSON fields are mismatched in some cases:

Frontend field	Backend field
highestEducation	highestEducationLevel
fieldOfStudy	major
desiredCountry	countryOfStudy
desiredProgram	desiredLevelOfStudy
The controller maps these backend names, but the frontend sends differently named values as well. This is compensated only when the frontend wrapper appends matching? It does not: ApplyPage sends the frontend names, and backend tries to read highestEducation, etc., which are actually closer but the selected catalog fields are not included.

The frontend also does not send programId, programName, or universityName.

10. Feature Implementation Matrix
Feature	Purpose	Frontend	Backend	Database	Status
Public home	Marketing	Complete static UI	None	None	COMPLETE/static
Program discovery	Student catalog	Static filtering	None	None	PARTIAL
Registration	Create student account	Complete form	Account creation	User	COMPLETE
Login	Authenticated session	Complete form	JWT	User	COMPLETE
Request call	Lead capture	Complete form	Public booking	Booking	COMPLETE
Application wizard	Submit consultancy application	Complete UI	Existing route	Applying	PARTIAL/BROKEN
Application tracking	Student view	Dashboard cards	Owned records only	Applying	PARTIAL
Counselor workflows	Case management	Missing	Missing	No counselor relation	MISSING
Staff dashboard	Internal operations	Missing	Staff role exists	None	MISSING
Admin dashboard	Manage content/users	Missing	Partial CRUD APIs	Multiple collections	DISCONNECTED
Document center	Passport/transcript storage	Not connected	Schema fields only	String fields	MISSING
Notifications	Application updates	Missing	Missing	Missing	MISSING
AI assistance	Conversational advice	Missing	Missing	Missing	MISSING
Payments	Fees and deposits	Missing	Missing	Missing	MISSING
Blog/news	Content publication	Missing	CRUD	Blog	DISCONNECTED
CMS pages	Editable content	Missing	CRUD	Page	DISCONNECTED
11. Database Architecture
Entities
User
Fields:

username
email
role
password
timestamps
Role enum:

student
staff
admin
Applying
Fields:

userId
Personal details
Education details
Program preferences
Passport/transcript paths
Status
Status description
timestamps
The model references User by ObjectId.

Booking
Fields:

Name
Email
Phone
Optional message
timestamps
Used for request-a-call and legacy comments because comments are also stored through this model.

Service
Title
Description
Price
timestamps
Blog
Title
Content
Author
timestamps
Destination
Name
Description
Location
Image URL
timestamps
Page
Title
Content
timestamps
Relationships
There is only one explicit foreign-key relationship:
Applying.userId → User._id


No relationships exist for:

Counselor → application
Counselor → student
Application → staff
Application → program
Application → university
Booking → application
Booking → counselor
User → profile
User → notification
Application → documents
Entity relationship diagram

ER-style entity diagram

12. Authentication and Authorization
Registration flow

Registration forces the role to student; request-supplied roles are ignored.

Login flow

The JWT expires after one hour.

Protected request flow
Frontend Axios interceptor
→ Authorization: Bearer token
→ verifyToken middleware
→ jwt.verify
→ req.userId
→ Controller
→ Optional requireRole
→ Database lookup
→ Controller action

Role authorization
requireRole():

Requires verifyToken first
Reads userId from the JWT
Loads the user from MongoDB
Compares the database role
Allows or returns 403
This is stronger than trusting role claims in the JWT.

Frontend authorization
The frontend only checks whether a token exists.

It does not:

Decode role
Call /auth/me
Verify staff/admin status
Hide unauthorized API operations
Prevent role manipulation from local storage
This is acceptable for UI convenience but not as security control.

Security weaknesses
No token refresh mechanism
No logout blacklist or server-side session revocation
Token is stored in local storage
No startup /auth/me verification
No rate limiting
No password reset
No account lockout
No MFA
Weak bearer parsing
No application status authorization
No document access control
No file storage
Authentication diagram

13. End-to-End Workflows
Registration and dashboard

Request call
RequestCallPage
→ validate name/email/phone
→ requestCall()
→ POST /api/bookings
→ createBooking()
→ Booking.create()
→ MongoDB
→ 201 bookingId
→ Frontend success card

Completeness: COMPLETE

Dashboard application listing
DashboardPage mounted
→ listMyApplications()
→ GET /api/applications
→ Bearer interceptor
→ verifyToken
→ req.userId
→ Applying.find({ userId })
→ sort createdAt descending
→ JSON array
→ Dashboard cards

Completeness: COMPLETE

Application submission
ApplyPage
→ validate wizard steps
→ submitApplication()
→ FormData creation
→ POST /api/applications
→ backend express.json()
→ req.body likely empty
→ createApplication()
→ required fields missing
→ 400 or 500

Completeness: PARTIAL/BROKEN

14. Architecture Diagrams
Overall architecture

Frontend architecture

Backend architecture

Communication architecture

Student consultancy lifecycle

15. Security and Code Quality Audit
Critical
1. Application submission cannot safely parse the frontend payload
Severity: Critical
Files: ApplyPage.jsx, api/applications.js, app.ts, applyController.ts
Evidence: Frontend sends FormData; backend only calls express.json() and has no multipart parser.
Impact: The most important study-abroad workflow may not submit.
Direction: Use one content model consistently, preferably JSON until actual files are implemented.
2. No private document storage or access control
Severity: Critical
Evidence: Passport/transcript fields exist only as strings.
Impact: Student identity or education documents could be exposed if later implemented carelessly.
Direction: Private object storage, signed URLs, ownership checks, and document audit logs.
High
3. No rate limiting or brute-force protection
Severity: High
Files: app.ts, authController.ts, bookingsController.ts
Impact: Login, registration, and public booking endpoints can be abused.
Direction: Rate limiting and progressive login throttling.
4. Weak Authorization header validation
Severity: High
File: authMiddleware.ts:10-22
Evidence: It extracts the second whitespace-separated component without requiring the Bearer scheme.
Impact: Scheme is not strictly enforced, and malformed values may behave inconsistently.
Direction: Require exactly /^Bearer\s+\S+$/.
5. No startup session validation
Severity: High
File: AuthContext.jsx
Evidence: Any stored token is considered a signed-in state.
Impact: Expired or deleted users remain visually signed in until a protected request fails.
Direction: Call /auth/me during provider initialization.
6. No application status authorization workflow
Severity: High
Evidence: Status is stored in Applying, but no update route or staff UI exists.
Impact: Staff cannot operate the consultancy lifecycle through the API.
Direction: Staff/admin status routes with explicit ownership and audit fields.
Medium
7. Local storage auth tokens
Severity: Medium
File: api/client.js, AuthContext.jsx
Impact: XSS can steal bearer tokens.
Direction: Prefer secure, HttpOnly, same-site cookies when architecture allows it.
8. Minimal validation
Severity: Medium
Evidence: Most controllers verify only truthy values.
Impact: Invalid emails, CGPA values, IDs, and update payloads may reach MongoDB or produce inconsistent responses.
Direction: Central validation middleware and schema validation on updates.
9. Invalid ObjectIds can become server errors
Severity: Medium
Evidence: findById calls do not consistently validate IDs.
Impact: Malformed IDs may return 500 instead of 400/404.
Direction: Mongoose ObjectId validation and explicit 400 responses.
10. No pagination
Severity: Medium
Evidence: Collection controllers return all records.
Impact: Eventually slow and memory-heavy.
Direction: Pagination and sorting parameters.
11. Update routes do not enable validators
Severity: Medium
Evidence: findByIdAndUpdate is used without { runValidators: true }.
Impact: Updates may bypass schema validation.
Direction: Run validators and restrict update fields.
12. Password field is not filtered
Severity: Medium
File: user.model.ts
Evidence: Password has no select: false.
Impact: Returning user documents without explicit projection may expose hashes internally or accidentally in future endpoints.
Direction: Use select: false and explicit safe response DTOs.
13. Test suite inconsistency
Severity: Medium
Files: tests/routes/*.test.ts
Evidence: Route tests are excluded by Jest configuration and appear outdated.
Impact: CI will not prove route behavior.
Direction: Separate unit/integration setup and update tests.
Low
14. Duplicate database connection implementation
Severity: Low
Files: config/index.ts, services/dbService.ts
Impact: Confusing responsibilities and future divergence.
Direction: One authoritative connection module.
15. Backend package naming
Severity: Low
File: package.json
Evidence: Package name is kuraz-backend.
Impact: Documentation and operational naming confusion.
Direction: Rename to brightway-backend.
16. README drift
Severity: Low
Evidence: README mentions incorrect environment names, admin middleware behavior, and missing .env.example.
Impact: Setup mistakes.
Direction: Replace with verified setup and endpoint documentation.
17. Legacy test dependencies
Severity: Low
Evidence: Old route tests expect default app export and old response shapes.
Impact: Misleading test maintenance.
Direction: Remove or rewrite them.
16. Technical Debt
Architecture
Controllers contain both validation and database operations.
No dedicated service/repository layer.
Public and admin features are in inconsistent controller styles.
Legacy and current frontend implementations exist in Git history, but the working tree is not a gradual migration—it is a replacement.
API consistency
Some delete operations return 200, some 204.
Some controllers return documents, others return messages.
Public and protected routes lack consistent validation and status conventions.
Program metadata has no backend representation.
Data model
No counselor/agent entity
No student profile entity
No application timeline entity
No document entity
No notification entity
No payment entity
No institution or program entity
Frontend
Static marketing and real API features coexist
Application draft can become stale
No role or account state
No /auth/me startup verification
No frontend tests
No global API abstraction beyond Axios wrapper
Some application fields are named differently between frontend and backend concepts
Configuration
No .env.example
README includes wrong environment documentation
Frontend environment variable is optional and defaults to localhost
CORS environment is required
Cloudinary credentials are optional but no upload route exists
Build/deployment
Frontend package lock is heavily modified
Backend package lock is modified
There is no deployment configuration in the verified current source
Root README contains no setup instructions
17. Overall Architecture Assessment
1. Architecture currently used
The implementation is a conventional two-application architecture:
React SPA
→ REST API
→ MongoDB


There is no microservice boundary or advanced CQRS/domain layer, which is appropriate for the current scale.

2. Frontend/backend separation
The frontend and backend are structurally separated.

However, integration is incomplete:

Public catalog is not backend-backed
Application submit is incompatible
Major backend CRUD APIs are unused
The frontend is not role-aware
3. Module organization
Frontend organization is clear:

Pages
Layout
API
Auth
UI
Data
Utilities
Backend organization is also conventional:

Routes
Controllers
Models
Middlewares
Config
Utilities
The separation is logically sound, though controllers are overloaded.

4. API consistency
Moderately consistent, but not complete:

/api/auth
/api/applications
/api/bookings
/api/services
/api/blogs
Problems:

Mixed response conventions
Mixed update validation
No pagination
No shared validation wrapper
Legacy routes
No API versioning
5. Database suitability
Suitable for early development, not yet suitable for the complete consultancy workflow.

The database has core entities but is missing:

Applications assigned to staff
Case history
University/program records
Document records
Notifications
Payments
Audit logs
Counselor profiles
6. Authentication model
JWT and database-backed role checks are appropriate for a small application.

It is not yet a mature staff system because it lacks:

Refresh tokens
Password reset
Staff provisioning
Session management
Account state
Role-aware frontend context
Audit logging
7. Main workflow integration
Only basic authentication and application listing are consistently integrated.

Request-call is complete.

Application submission is not complete.

Counselor processing is missing.

8. Mature areas
Express app structure
MongoDB startup
JWT middleware
Role middleware
Public booking storage
Application ownership retrieval
Basic frontend layout/routing
Static program browsing
9. Incomplete areas
Document management
Backend catalog
Application status updates
Counselor/admin operations
Notifications
Payment
Profile management
Test reliability
Deployment documentation
Session validation
10. Problems to address before expansion
Repair application submission
Add full role-aware frontend
Define staff/admin application APIs
Define a real application/document data model
Establish API response conventions
Establish validation conventions
Add integration tests
Add environment examples
Add rate limiting
Replace static catalog with backend data when ready
18. Prioritized Recommendations
Priority 1 — Correct application submission
Choose JSON or multipart, not mixed assumptions
Update frontend field names to match backend
Send programId, programName, and universityName
Add no file handling until private storage exists
Add application integration tests
Priority 2 — Establish application workflow
Add application status update endpoint
Restrict updates to staff/admin
Add application detail endpoint
Add application ownership and staff assignment
Add status history rather than only one status field
Priority 3 — Add startup session verification
Call /api/auth/me in AuthProvider
Store role in frontend auth state
Do not trust local token alone
Implement session expiration UI
Priority 4 — Add staff and admin roles
Create protected staff/admin routes
Add staff dashboard
Add application queue
Add booking list
Add status update UI
Add content management UI
Priority 5 — Document management
Use private object storage
Create document records
Separate document metadata from application documents
Require signed URLs
Apply ownership and staff authorization
Priority 6 — Replace static catalog data
Create University and Program backend entities
Add public program filtering
Add admin program management
Remove duplicated frontend constants
Priority 7 — Harden API security
Add rate limiting
Add strict bearer parsing
Add schema validation
Add pagination
Add update validators
Add Helmet and request limits
Add secure cookie or refresh-token strategy if preferred
Priority 8 — Modernize testing
Fix/remove excluded legacy route tests
Use an isolated test database
Test:
registration
login
role control
application ownership
application submission
booking creation
CORS
frontend API mismatches
Priority 9 — Improve configuration/documentation
Add .env.example
Document current endpoint structure
Rename the backend package
Add frontend README
Add deployment configuration
Clarify Cloudinary status
19. Developer Learning Roadmap
Stage 1 — Understand the request pipeline
Read:

main.jsx
App.jsx
api/client.js
AuthContext.jsx
server.ts
app.ts
Relevant router
Controller
Model
Stage 2 — Trace authentication
Follow:
RegisterPage
→ AuthContext
→ auth API
→ auth route
→ auth controller
→ User model
→ JWT
→ verifyToken
→ requireRole

Stage 3 — Trace successful owned data
Follow:
DashboardPage
→ applications API
→ GET route
→ verifyToken
→ getUserApplications
→ Applying.find({ userId })
→ dashboard cards

Stage 4 — Trace and repair the broken application flow
Compare:

ApplyPage.jsx
api/applications.js
app.ts
routes/applications.ts
applyController.ts
apply.model.ts
Stage 5 — Add staff workflows
Add:

Counselor or staff assignment
Application detail
Status history
Internal dashboard
Booking management
Stage 6 — Add real consultancy data
Add:

University
Program
Application
Document
Notification
Payment
Audit log
Stage 7 — Production hardening
Add:

Tests
Validation
Rate limits
Private storage
Monitoring
Structured logging
Deployment manifests
API documentation
Final Mental Model
BrightWay is currently a React SPA with a thin Express REST API and MongoDB, organized around three primary concepts:

User — authentication and roles
Booking — public consultation requests
Applying — student application data
The actual operational platform currently supports:

Public marketing
Static program discovery
Registration/login
One public consultation form
Owned application listing
It does not yet support the full consultancy lifecycle:

Counselor assignment
Application processing
Document uploads
Status updates
Staff/admin operations
Payments
AI assistance
Notifications
The application is at a credible Phase 0/Phase 1 foundation stage, but it is not yet a complete BrightWay consultancy platform.