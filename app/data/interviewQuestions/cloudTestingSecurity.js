/**
 * Unique, uncommon, scenario-based technical interview questions & answers
 * for Cloud, DevOps, Middleware, Software Testing & Cybersecurity/Networking courses.
 * 10 bespoke questions per course.
 */

export const CLOUD_TESTING_SECURITY_INTERVIEW_QA = {
  mulesoft: [
    {
      q: "In Mule 4, why does wrapping processors inside an `Async` scope lose Mule Event variable propagation back to the main flow?",
      a: "The `Async` scope clones the Mule Event onto a separate thread pool in parallel—so any `vars` modified or exceptions thrown inside `Async` never return to the main parent flow. Errors inside `Async` must be handled via an Error Handler inside a referenced subflow or global error handler.",
    },
    {
      q: "How do DataWeave `map`, `mapObject`, and `pluck` transform Arrays vs Objects differently—and why does `payload.items.*item` help on XML?",
      a: "`map` transforms Arrays into Arrays; `mapObject` transforms Object key-value pairs into a new Object; `pluck` converts an Object into an Array. When parsing XML with 1 or more repeated `<item>` tags, single-selector `payload.items.item` returns an Object when count=1, breaking `map` unless multi-value selector `.*item` forces an Array!",
    },
    {
      q: "What is the key behavioral difference between **On Error Propagate** and **On Error Continue** inside a Private Flow vs Main Flow?",
      a: "**On Error Propagate** rolls back and re-throws the error up to the parent caller (returning HTTP 500 error listener defaults unless customized). **On Error Continue** catches the failure, marks the subflow call successful (`200 OK` / next processor runs in parent!), and keeps the parent flow moving.",
    },
    {
      q: "Why does Mule 4's non-blocking reactive Threading Pool (`CPU_LIGHT`, `CPU_INTENSIVE`, `BLOCKING_IO`) eliminate manual thread-pool tuning from Mule 3?",
      a: "Mule 4 uses Project Reactor + Grizzly event loops and classifies every connector operation upfront into one unified thread-pool scheduling strategy—avoiding context-switch thrashing while keeping HTTP listeners responsive.",
    },
    {
      q: "In `For Each` vs `Batch Job` (`Batch Step`), what happens to a Mule record when processing 200,000 rows fails at record #50,000?",
      a: "`For Each` processes sequentially in RAM and halts completely on the first unhandled error (unless wrapped in Try). **Batch Job** persists records in queued VM/disk blocks asynchronously, isolates failed records automatically to a failure-only `Batch Step`, and keeps processing all remaining records.",
    },
    {
      q: "Why does `Choice` router fail silently on DataWeave conditions if you compare `vars.count == '5'` vs numeric types?",
      a: "DataWeave enforces strict type comparison (`'5' == 5` is `false` without coercion!). Always coerce cleanly (`(vars.count as Number) == 5`) or use explicit defaults (`default 0`).",
    },
    {
      q: "When deploying to CloudHub 1.0 vs CloudHub 2.0, how does Persistent Object Store behavior differ across multiple workers?",
      a: "In CloudHub multi-worker deployments, Persistent Object Store (`OSv2`) syncs key-value state across workers over HTTPS with rate/TTL limits—whereas In-Memory Object Store lives isolated per JVM worker and gets wiped on app restarts.",
    },
    {
      q: "Why must DataWeave transformations streaming 100 MB CSV/JSON payloads set `streaming=true` (`deferred=true`) carefully?",
      a: "Reading `payload` twice (`Logger` followed by `Transform`) exhausts non-repeatable streams unless repeatable-in-memory/file streams are active or `deferred=true` streams straight through to the outbound target.",
    },
    {
      q: "How do API Autodiscovery (`api-platform-gw:api`) and API Manager policies protect backend Process/System APIs without redeploying Mule JARs?",
      a: "Autodiscovery links the deployed runtime flow to API Manager via `API ID` + client credentials so Client ID Enforcement, Rate Limiting, and JWT validation policies apply dynamically at runtime.",
    },
    {
      q: "What is the subtle trap of putting synchronous DB calls inside `Scatter-Gather` without customizing its Error Handling?",
      a: "`Scatter-Gather` executes routes concurrently and aggregates results into an object `{0: payload0, 1: payload1}`. If even ONE route throws an error, the whole `Scatter-Gather` throws `MULE:COMPOSITE_ROUTING` discarding other routes unless each branch wraps its own `Try` scope with On Error Continue!",
    },
  ],
  "software-ag-webmethods": [
    {
      q: "In webMethods Integration Server, what hidden bug occurs if you forget `clearPipeline` or drop temporary variables inside long Flow loops?",
      a: "The Integration Server pipeline acts as a single shared IData map passed downstream. Lingering variables from iteration `i` pollute iteration `i+1`, silently overriding optional inputs or ballooning memory until dropped via Map Drop / `pub.flow:clearPipeline`.",
    },
    {
      q: "How does `BRANCH` with `evaluate labels = true` vs `false` behave differently in webMethods Flow Services?",
      a: "With `evaluate labels = false` (switching on a variable), IS matches the branch variable's exact string value against child step Labels. With `evaluate labels = true`, IS evaluates each child Label as an independent boolean expression (`%status% == '200' && %retry% < 3`) and executes the first true branch.",
    },
    {
      q: "In Universal Messaging (UM) + webMethods triggers, what happens to in-flight Guaranteed documents if a **Transient Error** triggers retry while `Suspend and Retry Later` is enabled vs disabled?",
      a: "If `ThrowExceptionForRetry` handles transient DB timeouts without suspending, sequential Serial Triggers block behind the failing message or exceed retry count. Enabling resource monitoring service (`Trigger -> Monitoring Service`) suspends the trigger cleanly until the downstream DB recovers.",
    },
    {
      q: "Why does a JDBC `LOCAL_TRANSACTION` adapter connection fail inside a single Flow Service when mixed with a `NO_TRANSACTION` adapter on two separate databases?",
      a: "An implicit or explicit ART transaction context in Integration Server allows multiple `NO_TRANSACTION` connections, at most ONE `LOCAL_TRANSACTION` connection, or multiple `XA_TRANSACTION` (two-phase commit) connections—mixing two `LOCAL_TRANSACTION` DBs in one transaction throws an `ARTTransactionException`!",
    },
    {
      q: "What is the key difference between webMethods **Document Publish/Subscribe** (Broker/UM) vs **Direct Service Invocation (`invoke` / REST)**?",
      a: "Direct REST/HTTP calls tightly couple availability and latency synchronously. UM Pub/Sub decouples producers from multiple independent consumers, guaranteeing durable delivery even when target downstream systems go offline for maintenance.",
    },
    {
      q: "Why do webMethods Flow `SEQUENCE` Try-Catch blocks (`Exit on FAILURE` wrapped inside outer `Exit on SUCCESS` + sibling `Exit on DONE`) sometimes miss capturing errors inside `pub.flow:getLastError`?",
      a: "In webMethods Designer, `pub.flow:getLastError` MUST be placed as the very first step inside the Catch (`Exit on DONE`) sequence—any prior step overwrites `lastError`—AND ensure the outer wrapper uses `Exit on SUCCESS` so the Catch block runs only when the Try block fails!",
    },
    {
      q: "How do webMethods Adapter Notifications (`Insert`/`Update`/`Basic Notification`) avoid polling stale database records infinitely?",
      a: "Basic Notifications require an explicit status flag column updated or deleted after publishing; standard Insert/Update Notifications create DB triggers + shadow buffer tables (`WM_*`) and clean consumed buffer rows automatically once published.",
    },
    {
      q: "Why does `LOOP over /items` fail silently when an XML input contains ONLY ONE `<item>` element?",
      a: "`pub.xml:xmlNodeToDocument` defaults single-occurrence elements to a Document instead of a DocumentList (`[]`) unless you map against an explicit Document Type (`makeArrays = false` + `documentTypeName`) or list `arrays = ['item']`.",
    },
    {
      q: "How do Transformer calls inside a MAP step execute differently from direct Flow invokes?",
      a: "Transformers run in isolated sub-pipelines strictly scoped to the variables explicitly wired into them, preventing accidental global pipeline pollution while running inside the single MAP step.",
    },
    {
      q: "Why is setting `stateless = true` on Flow Services critical for high-throughput REST/SOAP integrations on clustered Integration Servers?",
      a: "Stateful services create server-side HTTP session objects stored in memory per client request—exhausting JVM heap under automated load unless marked `stateless = true`.",
    },
  ],
  aws: [
    {
      q: "Why does an IAM **Explicit Deny** in ANY policy (Identity, SCP, Resource, Permissions Boundary) always override an **Allow**—even for `AdministratorAccess`?",
      a: "AWS IAM evaluation evaluates in strict order: Explicit Deny wins unconditionally across ALL applicable policies (SCP -> Permissions Boundary -> Identity/Resource Policy -> Session Policy). Missing Allow defaults to Implicit Deny.",
    },
    {
      q: "Why can an EC2 instance inside a **Private Subnet** still fail to download S3 files—even when it has a valid IAM Role and NAT Gateway—until you inspect Network ACLs vs Security Groups?",
      a: "Security Groups are stateful (return traffic allowed automatically), whereas **Network ACLs (NACLs)** are stateless! Blocking ephemeral return ports (`1024–65535`) outbound/inbound on the NACL breaks TLS responses even when port `443` outbound is allowed.",
    },
    {
      q: "Why should high-traffic EC2/Lambda workloads access S3 and DynamoDB via **Gateway VPC Endpoints** instead of routing through a NAT Gateway?",
      a: "NAT Gateways charge `$0.045/GB` data processing + hourly fees for every S3/DynamoDB byte leaving the VPC. Gateway VPC Endpoints route S3/DynamoDB privately over AWS backbone at **zero data-processing cost**.",
    },
    {
      q: "What causes an S3 bucket with public ACLs disabled (`Block Public Access` ON) to still leak objects internally across AWS accounts via Misconfigured Bucket Policies?",
      a: "Granting `Principal: '*'` without an `aws:PrincipalOrgID` or `aws:SourceArn` condition allows any authenticated AWS account worldwide to access objects—always scope resource policies tightly.",
    },
    {
      q: "When configuring an Application Load Balancer (ALB) + Auto Scaling Group, why do healthy EC2 apps suddenly enter infinite launch-terminate loops during traffic spikes?",
      a: "If **ELB Health Check Type** is enabled with too short a `HealthCheckGracePeriod`, Auto Scaling kills slow-booting instances before Java/Node completes startup—forcing replacements endlessly under load.",
    },
    {
      q: "Why can an AWS Lambda function inside a VPC run out of IP addresses OR hang on Cold Starts during traffic bursts?",
      a: "VPC-attached Lambdas allocate Hyperplane ENI private IPs from the target subnets (`ENI exhaustion` in tiny `/28` subnets), AND VPC Lambdas CANNOT reach the public internet (like external Stripe/Twilio APIs) even with a Public IP—requiring a Private Subnet + NAT Gateway!",
    },
    {
      q: "In RDS Multi-AZ vs Read Replicas, why shouldn't you use Read Replicas for immediate synchronous disaster failover?",
      a: "Multi-AZ uses synchronous physical standby replication with automatic DNS CNAME failover (`~60s`) and zero data loss, whereas Read Replicas use asynchronous replication (replication lag possible) meant for offloading read traffic.",
    },
    {
      q: "Why does DynamoDB throw `ProvisionedThroughputExceededException` even when total table RCU/WCU usage looks under 20%?",
      a: "Hot Partition Keys (e.g., logging every event under today's date string) concentrate 100% of writes onto a single 1,000-WCU physical partition! Design high-cardinality partition keys or write-sharding (`date#0..N`).",
    },
    {
      q: "Why is S3 `PUT` + `GET` immediately consistent now—yet **CloudFront** edge locations can still serve stale deleted S3 objects for 24 hours?",
      a: "S3 delivers strong read-after-write consistency, while CloudFront caches edge responses independently per `Cache-Control: max-age` / TTL until an explicit CloudFront Invalidation or versioned filename (`bundle.abc123.js`) rolls out.",
    },
    {
      q: "How does `STS AssumeRole` with `ExternalId` protect third-party SaaS integrations from the **Confused Deputy** attack?",
      a: "Without a unique tenant `ExternalId`, a malicious user at a multi-tenant SaaS vendor could trick the SaaS role into assuming *your* AWS account's IAM role by guessing your Role ARN.",
    },
  ],
  "google-cloud": [
    {
      q: "Why are Google Cloud **VPC Networks Global** while Subnets are Regional—and why can two GKE clusters in `asia-south1` and `us-central1` talk directly over internal IPs without VPC Peering?",
      a: "Unlike AWS/Azure regional VPCs, a single GCP VPC spans every GCP region worldwide automatically—letting regional subnets communicate natively across regions over Google's private fiber backbone.",
    },
    {
      q: "Why does granting `roles/editor` to a Compute Engine Service Account violate GCP security best practices?",
      a: "Primitive Basic Roles (`Owner`, `Editor`, `Viewer`) grant overly broad permissions across dozens of GCP services (like deleting GCS buckets or reading unrelated secrets). Always bind fine-grained Predefined Roles (`roles/storage.objectViewer`) + custom scopes.",
    },
    {
      q: "In Cloud Run, why can in-memory background goroutines or async node queues stop executing the millisecond HTTP `res.send()` finishes?",
      a: "By default (`CPU is only allocated during request processing`), Cloud Run throttles container CPU down to near-zero the instant an HTTP response returns! Offload background jobs to **Cloud Tasks** / **Pub/Sub** or enable `CPU always allocated`.",
    },
    {
      q: "What causes GKE pods using **Workload Identity** to still receive `403 Permission Denied` from Google Cloud APIs?",
      a: "Both ends of the binding must match: the Kubernetes ServiceAccount (`KSA`) must be annotated with `iam.gke.io/gcp-service-account`, AND the GCP ServiceAccount (`GSA`) must grant `roles/iam.workloadIdentityUser` specifically to `<PROJECT>.svc.id.goog[namespace/ksa]`.",
    },
    {
      q: "Why does GCP Cloud Storage NOT support atomic folder renames like a Linux filesystem?",
      a: "GCS objects live in flat bucket namespaces (`folder/file.txt` is just part of the object's key string). Renaming a 'folder' actually triggers N individual object copy + delete operations—making `mv gs://bucket/dir1 gs://bucket/dir2` slow for 100k objects.",
    },
    {
      q: "How do GCP Firewall Tags / Service Accounts simplify Zero-Trust rules compared to static IP CIDR ranges across Auto-Scaled VMs?",
      a: "Binding ingress rules (`allow tcp:5432`) to a **Target Service Account** instead of fluctuating VM IPs ensures only authenticated database-client VMs reach PostgreSQL even as Managed Instance Groups scale up/down.",
    },
    {
      q: "Why can Cloud SQL Private IP connections fail from Serverless Cloud Run unless a **Serverless VPC Access Connector** (or Direct VPC Egress) is configured?",
      a: "Cloud Run executes outside your VPC by default and cannot route `10.x.x.x` RFC-1918 Private Service Access ranges without Direct VPC Egress or a VPC Connector.",
    },
    {
      q: "In GCP IAM, how do Organizational Policies (`constraints/iam.allowedPolicyMemberDomains` or disabling public Cloud Storage access) enforce guardrails across dev projects?",
      a: "Organization Policy constraints operate at Folder/Org level above individual project IAM Admins—blocking creation of external service account keys or `allUsers` public buckets even if someone holds Project Owner.",
    },
    {
      q: "What is the key billing difference between **Cloud Storage Nearline/Coldline/Archive** early-deletion fees vs Standard storage?",
      a: "Cheaper cold tiers enforce minimum storage durations (`30`, `90`, `365` days); deleting or overwriting objects early still bills the full remaining minimum days plus higher retrieval GB fees.",
    },
    {
      q: "Why does **Google Cloud Armor** stop Layer-7 volumetric/SQLi attacks *before* traffic ever reaches your GKE or Compute Engine backends?",
      a: "Cloud Armor runs natively at Google's global Edge HTTP(S) Load Balancer POPs—dropping malicious WAF patterns and DDoS bursts at the network perimeter rather than scaling up origin pods.",
    },
  ],
  "microsoft-azure": [
    {
      q: "In Azure RBAC, why can a user with `Contributor` access on a Resource Group still fail to grant another teammate access to a Storage Account?",
      a: "`Contributor` permits full resource creation/modification EXCEPT assigning Azure RBAC permissions (`Microsoft.Authorization/*/Write`)—only `Owner` or `User Access Administrator` can assign roles.",
    },
    {
      q: "What breaks when connecting an Azure App Service to an Azure SQL Private Endpoint without configuring **VNet Integration + Private DNS Zone (`privatelink.database.windows.net`)**?",
      a: "Without Outbound VNet Integration, App Service hits public endpoints; without the linked Azure Private DNS Zone, `myserver.database.windows.net` resolves to the public IP rather than the private `10.x` endpoint!",
    },
    {
      q: "How do **Azure Resource Locks** (`CanNotDelete` vs `ReadOnly`) silently break automated CI/CD or autoscaling actions?",
      a: "Applying a `ReadOnly` lock at Resource Group level blocks even `Contributor` admins from updating Storage keys, rotating SAS tokens, or writing diagnostic settings—causing subtle deployment/runtime outages! Use `CanNotDelete` carefully for critical prod assets.",
    },
    {
      q: "Why does `Azure Load Balancer (Standard)` drop outbound internet traffic from backend VMs that lack a Public IP—even though `Basic` LB used to allow default outbound access?",
      a: "Standard Load Balancers are Secure-by-Default (`Outbound SNAT` blocked unless explicit **Outbound Rules**, a **NAT Gateway**, or instance Public IPs exist)—and Microsoft is deprecating default outbound access altogether in favor of Azure NAT Gateway.",
    },
    {
      q: "In Azure Storage Redundancy (`LRS` vs `ZRS` vs `GRS`), why does `GRS` fail to protect against single-zone latency unless paired with `GZRS`—and why are secondary replicas unreadable without `RA-GRS`?",
      a: "`LRS` replicates 3x inside ONE datacenter; `ZRS` spans 3 independent Availability Zones in one region; `GRS` replicates asynchronously to a paired region (`hundreds of miles away`), remaining unreadable until Microsoft failover unless `RA-GRS`/`RA-GZRS` is chosen.",
    },
    {
      q: "Why can deleting a Soft-Deleted **Azure Key Vault** still leave the exact same vault name locked for 90 days unless purged?",
      a: "Soft Delete + Purge Protection retains deleted vaults in recovery state (`7–90 days`) to stop ransomware destruction, preventing immediate Terraform re-creation with the identical name.",
    },
    {
      q: "How do **Azure Availability Zones** differ from legacy **Availability Sets** (`Update Domains / Fault Domains`)?",
      a: "Availability Sets protect against rack power/network failures *inside* one datacenter building, whereas Availability Zones isolate workloads across physically separate buildings (`~km` apart) with independent power, cooling, and networking (`99.99%` VM SLA).",
    },
    {
      q: "Why does enabling **Azure Policy (`Deny` effect)** audit existing non-compliant resources differently from blocking new deployments?",
      a: "Azure Policy evaluates `Deny` on ARM write requests (`PUT/PATCH`), flagging existing compliant drift as `Non-Compliant` without breaking running VMs until a `Modify`/`DeployIfNotExists` remediation task runs.",
    },
    {
      q: "When configuring **NSG (Network Security Group)** priorities (`100` to `4096`), what happens if a Subnet NSG allows port `443` while the VM NIC NSG denies port `443`?",
      a: "Inbound traffic passes through the Subnet NSG *first*, then the NIC NSG (both must independently permit traffic!). A deny at EITHER layer blocks the packet.",
    },
    {
      q: "Why do **Azure Spot VMs** get evicted with only a 30-second scheduled event notice—and what workloads should NEVER run on Spot?",
      a: "Spot VMs reclaim spare Azure capacity at huge discounts whenever paying standard demand rises or max price hits. Never run stateful single-node databases or synchronous monoliths on Spot—use them only for stateless batch workers/CI runners.",
    },
  ],
  devops: [
    {
      q: "Why can `COPY . .` BEFORE `RUN npm ci` inside a `Dockerfile` eliminate Docker layer caching on every single line edit?",
      a: "Docker caches layers top-down until a file checksum changes. Copying the whole source tree first invalidates `npm ci` / `pip install` whenever *any* source file changes! Copy `package*.json` first -> `RUN npm ci` -> `COPY . .` afterwards.",
    },
    {
      q: "Why does running Node.js or Python as PID 1 inside a Docker shell form (`CMD node server.js`) ignore `SIGTERM` during `docker stop` / Kubernetes rollouts?",
      a: "Shell form wraps commands in `/bin/sh -c`, which fails to forward `SIGTERM` down to `node`—forcing Docker/K8s to wait 10–30s then forcefully `SIGKILL` active requests! Use exec form `CMD [\"node\", \"server.js\"]` or `tini`/`dumb-init`.",
    },
    {
      q: "How do Multi-Stage Docker builds shrink an 800 MB Node/Go image down below 80 MB AND reduce CVE vulnerability scans?",
      a: "Build tools (`gcc`, TypeScript compilers, Maven, `devDependencies`) stay strictly inside the disposable `builder` stage; only the compiled binary/bundle copies into a tiny `alpine` or `distroless` runtime image.",
    },
    {
      q: "Why does `RUN apt-get update` on a separate line above `RUN apt-get install -y curl` break Dockerfiles months later?",
      a: "Docker caches the `apt-get update` layer with stale package metadata indefinitely! Always chain `RUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*` in one `RUN`.",
    },
    {
      q: "In Git CI/CD workflows, how does `git rebase` onto `main` create cleaner bisect history than repetitive `git merge`—yet why must you NEVER rebase shared public `main` commits?",
      a: "Rebasing rewrites commit hashes onto new parents; rebasing pushed commits shared by teammates forces divergent histories and destructive force-pushes. Rebase local feature branches freely; never rewrite shared `main`.",
    },
    {
      q: "What is the key architectural difference between **Blue-Green** vs **Canary** deployments during database schema migrations?",
      a: "Both Blue-Green and Canary run old v1 and new v2 app code simultaneously against the shared DB! Therefore, DB migrations MUST be backward-compatible (**Expand-Contract pattern**: add new nullable columns first, deploy v2, clean old columns later)—never drop/rename columns directly while v1 is still live!",
    },
    {
      q: "Why does putting `ADD` instead of `COPY` in a Dockerfile pose subtle build unpredictability?",
      a: "`ADD` secretly auto-extracts `.tar` archives and fetches remote URLs over the network (uncached/unverified), whereas `COPY` strictly and transparently copies local build context files.",
    },
    {
      q: "What is the difference between **Ansible** (push-based agentless) vs **Terraform** (declarative stateful IaC), and why do mature DevOps pipelines combine both?",
      a: "Terraform provisions and tracks cloud infrastructure resources via state files (VPCs, VMs, EKS clusters), while Ansible configures OS packages, hardening, and services inside running machines.",
    },
    {
      q: "Why is `latest` Docker image tag an anti-pattern in production Kubernetes manifests?",
      a: "`:latest` is mutable—node A pulls yesterday's image while node B autoscales with today's pushed digest, breaking rollback determinism and causing `ImagePullBackOff` / skewed bugs. Always pin immutable Git SHA tags or `@sha256:` digests.",
    },
    {
      q: "How does **GitOps (ArgoCD / Flux)** prevent configuration drift compared to imperative `kubectl apply` from CI runners?",
      a: "GitOps agents run *inside* the cluster pulling signed manifests continuously from Git, automatically reconciling manual hotfix drift back to Git's desired state without giving external CI servers root cluster credentials.",
    },
  ],
  kubernetes: [
    {
      q: "In Kubernetes, why can a Pod pass its **Liveness Probe** and keep crashing only to starve traffic—yet why is putting a Database check inside a Liveness Probe dangerous?",
      a: "If a Liveness Probe checks DB connectivity and the DB hiccups for 5 seconds, Kubernetes restarts EVERY app Pod simultaneously (cascading outage)! Use **Readiness Probes** to pull pods cleanly out of Service endpoints during downstream DB dips, keeping **Liveness Probes** strictly local to process deadlocks.",
    },
    {
      q: "What happens if a Kubernetes Container sets CPU `limits: 500m` when running multi-threaded JVM/Go/Node workloads (CFS Throttling)?",
      a: "Linux Completely Fair Scheduler throttles container CPU slices hard per `100ms` quota period even when the host node sits 80% idle—causing severe P99 latency spikes! Many teams set CPU `requests` accurately while omitting CPU `limits` (keep memory `limits == requests` to avoid OOMKill).",
    },
    {
      q: "Why does a Kubernetes Pod fail with `OOMKilled (Exit Code 137)` vs `CrashLoopBackOff`?",
      a: "`OOMKilled (137)` means Linux cgroups killed the container for exceeding its `resources.limits.memory`. `CrashLoopBackOff` means the process keeps exiting repeatedly (due to missing env vars, bad DB URL, or OOMKills) and kubelet applies exponential backoff (`10s, 20s, 40s...`).",
    },
    {
      q: "Why do `Deployment` rolling updates still drop ~1% of active HTTP requests during zero-downtime deploys unless `preStop` lifecycle hooks exist?",
      a: "Pod termination deletes kube-proxy/EndpointSlice iptables rules **asynchronously in parallel** with sending `SIGTERM`! Without a brief `preStop: sleep 5` hook + graceful server shutdown, new packets still arrive at a container that already closed its listening socket.",
    },
    {
      q: "What is the key difference between a `Deployment` + `Service`, vs a `StatefulSet` + **Headless Service (`clusterIP: None`)**?",
      a: "`Deployment` creates interchangeable random-ID pods sharing one virtual Service VIP. `StatefulSet` guarantees stable ordered DNS identities (`db-0`, `db-1`), deterministic rolling startup order, and dedicated persistent `VolumeClaimTemplates` per replica.",
    },
    {
      q: "How does `PodDisruptionBudget` (`PDB`, e.g., `minAvailable: 2`) protect apps during `kubectl drain` / cluster upgrades without blocking pod crashes?",
      a: "PDB stops *voluntary* evictions (node upgrades, Cluster Autoscaler scale-down) if active healthy pods would drop below threshold—crucial for Redis/Kafka quorum! (Note: setting `minAvailable: 100%` or `maxUnavailable: 0` blocks node upgrades permanently!)",
    },
    {
      q: "Why does **Horizontal Pod Autoscaler (HPA)** fail completely to scale pods if containers omit `resources.requests.cpu`?",
      a: "HPA calculates target utilization as a percentage of `requests` (`currentUsage / requestedCPU`). Without `requests` defined on every container in the Pod, HPA metrics return `<unknown>` and never scale.",
    },
    {
      q: "What is the difference between a Kubernetes **Taint/Toleration** vs **Node Affinity**?",
      a: "Taints *repel* ordinary pods away from specialized nodes (like GPUs) unless tolerated—but a pod with a Toleration CAN still schedule onto normal nodes! Combine Taint + Toleration WITH **Node Affinity** (`requiredDuringScheduling`) to bind pods strictly onto target nodes.",
    },
    {
      q: "Why does mounting a single `Secret` or `ConfigMap` using `subPath` break automatic updates when the ConfigMap changes?",
      a: "Kubernetes updates directory-mounted ConfigMaps via atomic symlink swaps. Mounting with `subPath: config.yaml` maps the direct file inode, skipping symlink updates until the Pod restarts.",
    },
    {
      q: "How do Kubernetes **NetworkPolicies** behave if NO NetworkPolicy exists in a namespace vs creating just ONE Ingress rule?",
      a: "By default K8s allows 100% open pod-to-pod traffic across namespaces. The moment ANY NetworkPolicy selects a Pod, all traffic *not explicitly allowed* by that policy becomes denied (`default-deny` isolation).",
    },
  ],
  jenkins: [
    {
      q: "In Jenkins Declarative Pipelines, why must you NEVER execute builds on the Controller (built-in) node directly?",
      a: "Running builds on the Controller node exposes `$JENKINS_HOME` credentials, `secrets/`, and Jenkins configuration to arbitrary build scripts and lets a runaway OOM/CPU job crash CI/CD for the whole organization! Set Controller executors to `0` and run on ephemeral Agents/Docker.",
    },
    {
      q: "Why does Groovy string interpolation `sh \"echo ${SECRET_PASS}\"` leak masked Jenkins credentials in console logs or `ps aux`?",
      a: "Groovy interpolates `${SECRET_PASS}` *before* passing the literal plaintext string to `sh`, defeating Jenkins secret masking! Always use **single quotes** `sh 'echo $SECRET_PASS'` so the OS shell expands the environment variable directly.",
    },
    {
      q: "What happens to a multi-hour Jenkins `Declarative Pipeline` during a Jenkins Controller restart unless steps are durable?",
      a: "Freestyle jobs die immediately on Controller restart; Pipeline (`Jenkinsfile`) checkpoints CPS execution state cleanly after steps so running agent shells can reattach once Jenkins comes back—provided steps don't store non-serializable Groovy closures in variables!",
    },
    {
      q: "Why does `java.io.NotSerializableException` crash Jenkins Pipelines inside helper Groovy loops (`list.each { ... }`)?",
      a: "Jenkins CPS transforms pipeline code into continuations serialized to disk. Built-in Groovy `.each` / `.collect` closures fail serialization across `sh` steps—always use standard C-style `for (int i = 0; ...)` loops or `@NonCPS` on pure fast helper functions (with ZERO Pipeline DSL steps inside!).",
    },
    {
      q: "How does `post { always { cleanWs() } }` + `stash`/`unstash` prevent disk exhaustion and workspace pollution across parallel stages?",
      a: "Accumulated `node_modules` / Docker layers fill agent disks fast; cleaning workspaces guarantees clean reproducible builds, while `stash`/`unstash` passes compiled artifacts safely between distinct agents.",
    },
    {
      q: "What is the key advantage of **Multibranch Pipeline** (`Jenkinsfile` in Git) + **Shared Libraries** (`vars/*.groovy`) over manually cloned UI Freestyle jobs?",
      a: "Multibranch auto-discovers PRs/feature branches cleanly without manual UI duplication, while Shared Libraries keep pipeline logic DRY and centrally updatable across 50+ microservices.",
    },
    {
      q: "Why should `timeout(time: 15, unit: 'MINUTES')` wrap `input` approval gates OUTSIDE the `agent` block (`agent none`)?",
      a: "Putting a human manual `input` gate *inside* an active `agent any` block locks an entire expensive build runner idle for hours/days waiting for approval! Request `input` before allocating the deployment agent.",
    },
    {
      q: "How do **Git Webhooks** eliminate Jenkins polling bottlenecks (`H/5 * * * *`) across 200 repositories?",
      a: "Polling spawns hundreds of periodic Git checks consuming Controller CPU/API quotas with 5-minute delays. GitHub/GitLab Webhooks push events instantaneously only when commits/PRs happen.",
    },
    {
      q: "Why can `parallel` stages overwriting the same Docker tag or shared directory cause flaky race conditions?",
      a: "Shared mutable workspace paths collide across concurrent branches unless stages isolate subdirectories, use container agents per branch, and tag builds with unique `$BUILD_NUMBER` / `$GIT_COMMIT`.",
    },
    {
      q: "What happens if an `always` post block throws an error while trying to notify Slack or archive missing artifacts?",
      a: "An uncaught failure in `post { always }` can mark an otherwise green build `FAILURE` unless `catchError` or `allowEmptyArchive: true` guards optional cleanup.",
    },
  ],
  terraform: [
    {
      q: "Why must production teams NEVER store `terraform.tfstate` inside Git or local laptops—and how do Remote Backends + State Locking prevent infrastructure corruption?",
      a: "`tfstate` contains plaintext secrets (DB passwords, keys), and local copies drift across teammates. Remote Backends (S3 + DynamoDB / native `.tflock`, Azure Blob lease, GCS) encrypt state centrally and enforce locking so two `terraform apply` runs never corrupt resources concurrently.",
    },
    {
      q: "Why is `for_each = toset(...)` vastly safer than `count = length(list)` when removing an item from the middle of a list?",
      a: "`count` indexes resources numerically (`aws_iam_user.u[0]`, `[1]`, `[2]`). Deleting index `[1]` shifts `[2]` down into `[1]`, forcing Terraform to **destroy and recreate** unrelated downstream production resources! `for_each` keys resources by stable string map keys.",
    },
    {
      q: "What does `terraform apply` actually do if someone manually tweaked an AWS Security Group rule inside the Console (`Configuration Drift`)?",
      a: "During `plan`, Terraform refreshes live cloud state against `tfstate`, detects the manual console rule isn't declared in `.tf`, and reverts/removes the unauthorized change on the next `apply`.",
    },
    {
      q: "How does `lifecycle { create_before_destroy = true }` + `prevent_destroy = true` protect critical databases and zero-downtime Load Balancer certs?",
      a: "`create_before_destroy` spins up replacement certs/Launch Templates *before* deleting old ones (preventing brief outages), while `prevent_destroy = true` makes Terraform abort any `plan` that would accidentally wipe a production RDS database.",
    },
    {
      q: "Why can marking a Terraform variable `sensitive = true` STILL leak secrets inside `terraform.tfstate`?",
      a: "`sensitive = true` ONLY masks terminal CLI stdout/stderr display! Terraform STILL writes literal cleartext values into the state file—requiring encrypted remote backends, KMS encryption, and tight S3 IAM access.",
    },
    {
      q: "What is the key difference between `terraform taint` (now `-replace`) vs deleting a resource block from `.tf`?",
      a: "`terraform apply -replace='aws_instance.app'` forces replacement of a damaged resource while keeping it declared in HCL, whereas deleting the block removes it permanently.",
    },
    {
      q: "Why do `depends_on` abuses inside Terraform modules slow plans down and hide data-flow dependencies?",
      a: "Prefer implicit dependencies (`vpc_id = aws_vpc.main.id`) so Terraform parallelizes independent branches cleanly. Overusing `depends_on` on whole modules forces serial execution and causes unexpected known-after-apply cascades.",
    },
    {
      q: "When should you split monolithic `main.tf` into isolated **Directory/State folders** (`dev/`, `staging/`, `prod/`) instead of sharing `terraform workspace`?",
      a: "Workspaces share the exact same backend bucket and module code—one bad merge can accidentally run `apply` against `prod` if a developer stays on the wrong workspace! Separate directories with distinct AWS Accounts/backends isolate blast radius completely.",
    },
    {
      q: "How do `moved {}` blocks (`Terraform 1.1+`) allow safely refactoring a resource into a reusable Module WITHOUT destroying and recreating live infra?",
      a: "Adding `moved { from = aws_s3_bucket.logs to = module.storage.aws_s3_bucket.logs }` updates state paths smoothly in-place instead of treating the refactor as `destroy + create`.",
    },
    {
      q: "Why does putting `.terraform/` and `*.tfstate` in `.gitignore` yet committing `.terraform.lock.hcl` stabilize team CI builds?",
      a: "`.terraform/` holds giant OS-specific binary plugins (`hundreds of MB`), whereas `.terraform.lock.hcl` pins exact verified provider hashes so every CI runner and developer installs identical deterministic provider versions.",
    },
  ],
  "aws-devops": [
    {
      q: "When designing AWS ECS/EKS CI/CD pipelines, why does **OIDC Federation** (`GitHub Actions -> STS`) eliminate static `AWS_ACCESS_KEY_ID` secrets completely?",
      a: "Long-lived IAM access keys leaked from CI secrets stay valid until rotated. OIDC exchanges short-lived signed CI job tokens (scoped to exact Git repo + `main` branch) for temporary 15-minute STS credentials with zero stored keys.",
    },
    {
      q: "In an AWS Application Load Balancer + Auto Scaling Group blue/green deploy, how does `Deregistration Delay` (`Connection Draining`) prevent dropped API requests?",
      a: "When an instance leaves the Target Group, ALB stops routing *new* connections immediately yet waits up to `deregistration_delay` seconds so active in-flight HTTP requests finish cleanly before termination.",
    },
    {
      q: "Why should EKS pods run Kubernetes **IRSA / EKS Pod Identity** rather than attaching broad permissions to the underlying EC2 Node Instance Profile?",
      a: "Attaching S3/DynamoDB policies to the EC2 Node IAM Role grants *every single pod* on that worker node identical access (violating least privilege and exposing SSRF risks). IRSA binds distinct IAM roles strictly per Pod ServiceAccount.",
    },
    {
      q: "Why can Terraform fail on `aws_ecs_service` + `aws_alb_target_group` updates if `desired_count` fights Auto Scaling?",
      a: "Once AWS Application Auto Scaling scales an ECS service up from `2` to `8` tasks, the next `terraform apply` tries resetting `desired_count` back down to `2` unless `lifecycle { ignore_changes = [desired_count] }` is configured.",
    },
    {
      q: "How do **SSM Parameter Store** vs **AWS Secrets Manager** differ for DevOps pipelines?",
      a: "SSM Parameter Store handles hierarchical config/encrypted parameters free for standard keys, while Secrets Manager adds built-in **automated rotation Lambdas** for RDS/Redshift database passwords and cross-account sharing.",
    },
    {
      q: "Why can pulling Docker images from public Docker Hub inside AWS CodeBuild / EKS trigger sudden `429 Too Many Requests` failures?",
      a: "Docker Hub strictly throttles anonymous/NAT-shared IPs. Mirror base images inside **Amazon ECR Public / Private Pull-Through Cache** so builds pull fast over private AWS traffic with zero rate limits.",
    },
    {
      q: "When monitoring AWS DevOps apps, how do CloudWatch Logs Metric Filters + **Composite Alarms** cut alert fatigue?",
      a: "Single noisy CPU alerts wake engineers unnecessarily during deployments. Composite Alarms fire PagerDuty ONLY when multiple signals align (e.g., `5xx Error Rate > 2% AND TargetResponseTime > 2s`).",
    },
    {
      q: "Why does `terraform destroy` fail to delete an AWS VPC when Lambdas or Load Balancers previously ran inside it?",
      a: "Orphaned Lambda Hyperplane ENIs, active Target Group ENIs, or non-empty S3 buckets with versioning block VPC/IGW deletion—clean dependent ENIs and enable `force_destroy` only carefully on non-critical buckets.",
    },
    {
      q: "In AWS CodePipeline / Jenkins + Docker, why does caching Docker layers (`--cache-from` / BuildKit registry cache) slash CI deploy times by 70%?",
      a: "Ephemeral build agents start with empty `/var/lib/docker` every run; pulling remote ECR layer cache lets BuildKit skip unmodified `npm ci` / Maven dependency layers automatically.",
    },
    {
      q: "How does AWS **Security Hub / Inspector + Trivy in CI** enforce Shift-Left DevSecOps before containers hit EKS?",
      a: "CI scans `Dockerfile`, Terraform (`tfsec`/`Checkov`), and built images via `Trivy` failing builds on `CRITICAL` CVEs immediately, while AWS Inspector continuously monitors running ECR digests afterwards for newly disclosed zero-days.",
    },
  ],
  "java-for-software-testing": [
    {
      q: "Why does `String s1 = new String('qa'); String s2 = 'qa'; s1 == s2` return `false` inside test assertions?",
      a: "`new String(...)` forces a distinct heap allocation outside the String Constant Pool, so `==` compares memory addresses rather than text. Test assertions must ALWAYS use `.equals()` or AssertJ/TestNG `assertEquals(s1, s2)`.",
    },
    {
      q: "Why is `ThreadLocal<WebDriver>` mandatory in Java Selenium TestNG parallel runs (`parallel='methods'`)?",
      a: "A shared `static WebDriver driver` across 4 parallel test threads causes threads to hijack each other's URLs, click wrong tabs, and crash with `NoSuchSessionException` when one thread calls `driver.quit()`! `ThreadLocal` isolates one dedicated browser per worker thread.",
    },
    {
      q: "In Java Selenium frameworks, how do `HashMap<String, String>` / POJOs cleanly replace messy 15-parameter Page Object methods?",
      a: "Passing raw parameter lists (`fillForm(fn, ln, email, phone, zip...)`) breaks whenever a field changes. Passing a Test Data POJO or Map cleanly decouples test cases from page method signatures.",
    },
    {
      q: "What causes `NullPointerException` inside TestNG `@Test` methods when an engineer initializes Page Objects inside the constructor instead of `@BeforeMethod`?",
      a: "TestNG instantiates test classes *once* upfront BEFORE `@BeforeMethod` initializes `WebDriver`! Any `@FindBy` or Page Object created at field/constructor time captures `driver = null`. Initialize pages strictly inside `@BeforeMethod` after launching the browser.",
    },
    {
      q: "Why does catching `Exception` and doing `e.printStackTrace()` inside a Page Object method hide real test failures in CI reports?",
      a: "Swallowing exceptions lets the test continue and report GREEN even though a button click crashed! Log screenshot diagnostics, then re-throw or let TestNG/Extent listeners record the exact `AssertionError` / `TimeoutException`.",
    },
    {
      q: "How do Java `List` vs `Set` solve validating sorted UI tables and detecting duplicate dropdown items in 3 lines of code?",
      a: "Extract UI column text into an `ArrayList`, clone and sort a copy (`Collections.sort`) to assert ascending order, and load into a `HashSet` (`set.size() == list.size()`) to prove zero duplicate options exist.",
    },
    {
      q: "Why does `FileInputStream` reading Excel test data without `try-with-resources` lock `.xlsx` files on Windows CI runners?",
      a: "Unclosed Apache POI streams hold OS file handles indefinitely until GC runs, blocking subsequent suite runs or cleanup steps from writing reports. Always wrap workbook streams in `try (FileInputStream fis = ...)`.",
    },
    {
      q: "What is the key OOP difference between **Abstract Class** (`BaseTest` / `BasePage`) and **Interface** (`RetryAnalyzer`, `ITestListener`) inside automation frameworks?",
      a: "Use abstract classes (`BasePage`) to share common state (`WebDriver`, `WebDriverWait`) and reusable helper implementations across related subclasses; implement interfaces to plug standardized behavior contracts into TestNG/JUnit hooks.",
    },
    {
      q: "How does **Builder Pattern** in Java make API / Test Data generation (`UserPayload.builder().role('admin').build()`) dramatically cleaner for REST Assured + Selenium?",
      a: "Tests can override only the 1–2 edge-case fields under test while keeping clean valid defaults for the remaining 15 fields without telescoping constructors.",
    },
    {
      q: "Why is `SoftAssert` dangerous in TestNG if you forget `softAssert.assertAll()` at the end—or reuse the same `SoftAssert` instance across multiple `@Test` methods?",
      a: "Without `.assertAll()`, failed soft checks never fail the test! And reusing a class-level `SoftAssert` leaks test #1's failure into test #2—always instantiate a fresh `SoftAssert` per `@Test` method.",
    },
  ],
  selenium: [
    {
      q: "Why does **`StaleElementReferenceException`** happen in modern React/Angular apps even right after `element.isDisplayed()`—and how do you fix it cleanly?",
      a: "When React/Angular re-renders or re-hydrates a DOM container between finding `WebElement` and clicking it, the old DOM node pointer detaches. Never store stale `WebElement` references across async transitions; relocate dynamically via `By` locators inside `WebDriverWait` / `ExpectedConditions.refreshed(...)`.",
    },
    {
      q: "Why should you NEVER mix `implicitlyWait` and `explicitWait` (`WebDriverWait`) in the same Selenium session?",
      a: "Selenium docs warn that mixing implicit + explicit waits causes unpredictable exponential wait spikes (e.g. `ExpectedConditions.invisibilityOf` waiting for an implicit 10s poll loop on *every* check cycle!). Keep `implicitlyWait` at `0` and rely purely on Explicit / Fluent Waits.",
    },
    {
      q: "How do you automate elements buried inside a **Shadow DOM (`#shadow-root (open)`)** in Selenium 4 without failing `NoSuchElementException`?",
      a: "Normal `driver.findElement(By.xpath(...))` cannot pierce Shadow DOM boundaries! In Selenium 4, locate the host element then call `host.getShadowRoot().findElement(By.cssSelector(...))` (note: only CSS selectors work inside Shadow Roots, never XPath!).",
    },
    {
      q: "What is the difference between `ElementClickInterceptedException` vs `ElementNotInteractableException`, and why is `JavascriptExecutor` `.click()` a last resort?",
      a: "`Intercepted` means a sticky navbar, modal backdrop, or toast physically covers the button; `NotInteractable` means it's hidden (`display: none`) or disabled. `JavascriptExecutor` bypasses real user visibility checks—hiding genuine UI overlap bugs from QA unless explicitly warranted.",
    },
    {
      q: "Why can XPath expressions relying on `contains(@class, 'btn')` or full copied Chrome XPaths (`div[3]/div[2]/span[1]`) break every sprint?",
      a: "Positional/absolute XPaths snap whenever a marketing banner shifts a `div`, and partial class matches collide across buttons. Prefer stable `data-testid`, semantic ARIA attributes, or anchored relative CSS/XPath (`//label[text()='Email']/following::input[1]`).",
    },
    {
      q: "How do you handle `iframe` switching reliably so subsequent tests don't crash outside the frame?",
      a: "Use `wait.until(ExpectedConditions.frameToBeAvailableAndSwitchToIt(frameLocator))` and ALWAYS return with `driver.switchTo().defaultContent()` inside a `try ... finally` block (`parentFrame()` for nested frames).",
    },
    {
      q: "Why does `driver.close()` vs `driver.quit()` matter at scale on Selenium Grid / CI?",
      a: "`driver.close()` shuts only the active tab while leaving ChromeDriver orphan processes and Grid sessions alive consuming RAM until timeout! Always tear down cleanly with `driver.quit()`.",
    },
    {
      q: "How does **Relative Locators** in Selenium 4 (`above`, `below`, `toRightOf`, `near`) solve dynamic forms lacking IDs?",
      a: "`RelativeLocator.with(By.tagName('input')).below(By.id('emailLabel'))` locates controls visually by layout relationship, remaining resilient to wrapper `div` changes.",
    },
    {
      q: "Why does uploading files via `<input type='file'>` work far better with `element.sendKeys('/abs/path')` than OS Robot/AutoIT popups?",
      a: "OS native dialogs freeze headless Linux Docker browsers completely (`Robot` fails without X11 display!). Calling `sendKeys(absolutePath)` directly on the `<input type='file'>` bypasses the OS picker cleanly on every OS and Grid node (with `LocalFileDetector` remotely).",
    },
    {
      q: "How do you capture **Browser Console Errors & Network 500 Responses** automatically during Selenium 4 runs using BiDi / DevTools (`CDP`)?",
      a: "Selenium 4 `DevTools` / BiDi listeners attach to `Log` and `Network` domains so tests automatically fail or attach logs whenever a frontend triggers uncaught JS exceptions or `500` API responses.",
    },
  ],
  playwright: [
    {
      q: "Why is `page.waitForLoadState('networkidle')` officially discouraged by Playwright for SPAs—and what should replace it?",
      a: "Modern apps keep analytics beacons, WebSockets, or polling pings open so `networkidle` either hangs until 30s timeout or resolves prematurely before lazy React chunks render! Wait explicitly for user-visible locators (`expect(locator).toBeVisible()`) or specific API responses (`page.waitForResponse(...)`).",
    },
    {
      q: "How do Playwright **Locators** differ fundamentally from Puppeteer/Selenium element handles—and why do they almost never go stale?",
      a: "A Playwright `Locator` does NOT hold a cached DOM handle; it represents an instruction to re-query cleanly right before every action with built-in strictness checks (errors cleanly if >1 match) and auto-waiting for visibility, stability, and enabled state.",
    },
    {
      q: "Unlike Selenium, why does Playwright pierce **Open Shadow DOM** automatically—yet how do `frameLocator` iframes behave differently?",
      a: "Playwright CSS/role locators traverse open Shadow Roots seamlessly without special helper calls, whereas `iframe` contexts still require scoping via `page.frameLocator('#payFrame').getByRole(...)` (and `closed` Shadow DOM still blocks standard DOM queries).",
    },
    {
      q: "How does **`Browser -> BrowserContext -> Page`** isolation let Playwright run 20 parallel authenticated tests in < 2 seconds without launching 20 Chromium binaries?",
      a: "Each `BrowserContext` acts like an isolated incognito profile (~milliseconds to create) with separate cookies, `localStorage`, and permissions inside a single shared Chromium OS process.",
    },
    {
      q: "How do you reuse authenticated login state (`storageState.json`) safely across Playwright workers WITHOUT hitting login UI 100 times?",
      a: "Run a single setup project (`globalSetup` / `setup` dependency) that logs in once via API or UI, saves `context.storageState({ path: '.auth/user.json' })`, and injects that `storageState` cleanly into every worker—with isolated per-worker accounts if tests mutate user state!",
    },
    {
      q: "Why is `await expect(locator).toBeVisible()` vastly superior to `expect(await locator.isVisible()).toBe(true)`?",
      a: "`locator.isVisible()` resolves *immediately* once without auto-retrying—failing flakily if the spinner hides 50ms later! Web-first assertion `await expect(locator).toBeVisible()` auto-polls reliably until timeout.",
    },
    {
      q: "How do `page.route('**/api/**', ...)` network mocks vs `APIRequestContext` hybrid testing speed up E2E reliability?",
      a: "Use `request` (`APIRequestContext`) to seed/clean real test DB records fast over HTTP before the test, and use `page.route` selectively to simulate tricky `503` server failures, offline timeouts, or third-party payment webhooks.",
    },
    {
      q: "Why do headless CI Playwright tests sometimes pass locally yet fail in GitHub Actions—and how does **Trace Viewer (`trace: 'on-first-retry'`)** diagnose it in 30 seconds?",
      a: "CI containers have slower CPUs, narrower viewports, or timezone differences. Enabling `trace: 'on-first-retry'` records DOM snapshots per action, network HAR timelines, and console logs—letting you scrub step-by-step visually offline.",
    },
    {
      q: "What breaks when testing `window.open` / OAuth popups or multi-tab checkout without `Promise.all([page.waitForEvent('popup'), btn.click()])`?",
      a: "Clicking *before* registering the `waitForEvent` listener loses the race if the popup opens synchronously! Starting `waitForEvent('popup')` / `waitForEvent('download')` concurrently inside `Promise.all` guarantees capture.",
    },
    {
      q: "How do you avoid race conditions when parallel Playwright workers modify the same database search records?",
      a: "Give each worker unique prefixed test data (`testInfo.workerIndex` / UUIDs) or separate per-worker accounts rather than asserting global shared row counts across parallel specs.",
    },
  ],
  typescript: [
    {
      q: "What is the critical safety difference between `any` and `unknown` inside TypeScript test automation and API wrappers?",
      a: "`any` disables TypeScript type checking completely (letting `res.foo.bar()` fail silently at runtime). `unknown` accepts any parsed JSON value yet FORCES you to narrow/validate type (`typeof`, `in`, Zod) before accessing properties.",
    },
    {
      q: "Why can `interface Page { ... }` and `type Page = ...` behave differently regarding Declaration Merging and Discriminated Unions?",
      a: "`interface` declarations with the same name automatically merge (used by Express/Playwright module augmentation), whereas `type` aliases support discriminated unions (`Result = Ok | Err`), mapped types, and conditional tuple types.",
    },
    {
      q: "How do **Discriminated Unions** + `never` exhaustiveness checks (`const _check: never = state`) catch missing test/UI cases at compile time?",
      a: "Adding a tagged literal (`kind: 'loading' | 'success' | 'error'`) lets TypeScript narrow fields automatically in `switch`, and assigning `default: const _x: never = state` causes an instant compile error whenever someone adds a 4th state later without updating handlers!",
    },
    {
      q: "Why does `tsconfig.json` `strictNullChecks: true` catch half of production JavaScript crashes (`Cannot read properties of undefined`)?",
      a: "Without `strictNullChecks`, `null` and `undefined` secretly inhabit *every* type (`string`, `User`), hiding missing null guards. Enabling it forces explicit `User | undefined` narrowing (`?.` or `if (!user) throw`).",
    },
    {
      q: "What does TypeScript's `satisfies` operator solve that plain type annotations (`const cfg: Record<string, Route> = ...`) lose?",
      a: "Typing `cfg: Record<string, Route>` widens away exact literal key autocomplete (`cfg.home` becomes nullable/loose). `satisfies Record<string, Route>` validates shape compliance *while preserving exact inferred literal key types*!",
    },
    {
      q: "Why does `keyof typeof MY_ENUM` or `as const` objects often outperform TypeScript `enum` in modern codebases?",
      a: "Numeric TS `enum` emits weird reverse-mapping objects at runtime and accepts arbitrary numbers without warnings! `const STATUS = { OPEN: 'open', CLOSED: 'closed' } as const` has zero runtime bloat and clean literal inference.",
    },
    {
      q: "How do Generics (`<T extends BaseEntity>`) + Utility Types (`Partial<T>`, `Pick<T, K>`, `Omit<T, 'id'>`) keep API request/response test fixtures DRY?",
      a: "`Omit<User, 'id' | 'createdAt'>` auto-derives valid Create payloads directly from the DB model type, while `Partial<User>` builds Patch overrides—automatically flagging test fixture breakage whenever backend schemas change.",
    },
    {
      q: "Why does `.catch((err) => err.message)` fail under `useUnknownInCatchVariables` in strict TypeScript?",
      a: "Any thrown value in JS could be a string, null, or custom object—not always `Error`. Strict TS types `catch (err: unknown)`, requiring `err instanceof Error ? err.message : String(err)`.",
    },
    {
      q: "What subtle bug happens if you pass `Object.keys(myObj)` into `.map((k) => myObj[k])` in TypeScript?",
      a: "Because TypeScript objects allow extra structural subtyping properties at runtime, `Object.keys()` intentionally returns `string[]` rather than `(keyof T)[]`—preventing unsafe indexing errors.",
    },
    {
      q: "Why does forgetting `await` inside `test('checks status', () => { expect(api.get()).resolves.toBe(200); })` silently pass broken tests?",
      a: "Returning or awaiting async assertions is mandatory—without `await` / `return`, Jest/Playwright finishes the synchronous callback immediately before the rejected Promise ever resolves! Enable `@typescript-eslint/no-floating-promises`.",
    },
  ],
  "automation-testing": [
    {
      q: "Why is **Test Pyramid** balance critical—and why do teams fail when 90% of tests are UI browser E2E scripts?",
      a: "Heavy UI-only suites run slowly (`45+ min`), flake on minor CSS/network timing, and hide root causes. Push logic/contract checks down to fast Unit + API (`REST/GraphQL`) integration tests, keeping E2E focused cleanly on critical business user journeys.",
    },
    {
      q: "How do you make flaky E2E tests **deterministic** across shared CI environments without adding `Thread.sleep(5000)`?",
      a: "Eliminate fixed sleeps; wait on deterministic network/DOM state transitions, seed isolated per-test data via API before opening the browser, disable non-deterministic CSS animations/ads, and use independent test accounts per worker.",
    },
    {
      q: "When combining UI + API Automation in one framework, how does API pre-seeding slash test duration by 60%?",
      a: "Instead of clicking through 4 UI pages just to test 'Order Cancellation' (#step 5), fire an instant authenticated `POST /api/orders` call in 80ms, open `/orders/{id}` directly in Playwright/Selenium, and test the exact UI cancellation flow cleanly.",
    },
    {
      q: "What breaks when Page Object classes contain `Assert.assertEquals(...)` validations mixed inside navigation actions?",
      a: "Coupling assertions directly inside Page Objects kills reuse across negative tests (e.g. testing invalid login errors vs happy login!). Keep Page Objects focused strictly on **actions & state queries**, holding **assertions inside Test specs**.",
    },
    {
      q: "How do you structure Data-Driven Tests cleanly across dev/QA/staging without hardcoding URLs or DB secrets?",
      a: "Inject environment-specific base URLs and credentials from CI env variables / `.env` profiles (`ENV=qa`), keeping parameterized test matrices cleanly separated in JSON/CSV/fixture factories.",
    },
    {
      q: "Why does testing `200 OK` HTTP status alone miss critical API bugs in Postman / RestAssured / Playwright?",
      a: "An API can return `200 OK` with `{ error: 'failed' }`, missing fields, wrong data types, leaked password hashes, or unpaginated slow payloads! Always assert **JSON Schema contracts**, business values, response headers, latency SLAs, and negative authorization (`401/403/404`).",
    },
    {
      q: "How do you prevent automated **RetryAnalyzers** (`maxRetries = 2`) from hiding real intermittent production race conditions?",
      a: "Retries unblock temporary network blips in CI, but every retried pass MUST still log/alert as a **Flaky Warning** in CI metrics so QA investigates and fixes the underlying UI or backend race condition.",
    },
    {
      q: "What causes false positives in **Cross-Browser Mobile Responsive** testing if automation runs solely at `1920x1080`?",
      a: "Buttons pushed off-screen, sticky cookie bars covering submit CTAs, or hamburger menus failing touch events only trigger at mobile `390x844` viewports—configure multi-viewport / device emulation profiles in CI.",
    },
    {
      q: "How do you test email OTP / Magic Link / Webhook payment callbacks reliably in end-to-end CI pipelines?",
      a: "Never scrape live Gmail UI (blocked by CAPTCHA/2FA!). Use dedicated test inbox APIs (Mailhog/Mailosaur/Ethereal), deterministic QA sandbox OTP bypasses gated strictly outside prod, or API webhook triggers.",
    },
    {
      q: "How do you decide which manual regression cases deserve automation first (`Automation ROI`)?",
      a: "Prioritize stable, high-frequency, business-critical flows across builds (auth, checkout, lead forms, calculations, multi-browser matrices) rather than one-off cosmetic checks or rapidly changing prototypes.",
    },
  ],
  ccna: [
    {
      q: "What happens at **Layer 2 vs Layer 3** when Host A (`192.168.1.10/24`) pings a remote server (`8.8.8.8`)—which addresses change at every router hop?",
      a: "The **Source/Destination IP** stays unchanged end-to-end (`192.168.1.10 -> 8.8.8.8`, barring NAT), whereas the **Source/Destination MAC addresses** get rewritten at every single Layer-3 router hop using ARP toward the next-hop gateway.",
    },
    {
      q: "Why do two OSPF routers get stuck in **`EXSTART / EXCHANGE`** or **`INIT`** neighbor state permanently?",
      a: "`INIT` stalls usually stem from ACLs blocking multicast `224.0.0.5`, mismatched Hello/Dead timers, subnet mask mismatch, or Area ID mismatch. Getting stuck in **`EXSTART / EXCHANGE`** almost always indicates an **MTU mismatch** between interfaces!",
    },
    {
      q: "How does **Longest Prefix Match** determine routing even when RIP/OSPF have different Administrative Distances?",
      a: "Routers evaluate **Administrative Distance** ONLY when comparing identical prefix lengths across different routing protocols; at packet forwarding time, **Longest Prefix Match** (`/28` beats `/24` beats `0.0.0.0/0`) ALWAYS wins regardless of protocol or metric!",
    },
    {
      q: "What catastrophic Layer-2 outage happens if **Spanning Tree Protocol (STP)** is disabled on redundant switched loops?",
      a: "Without STP blocking redundant links, Ethernet broadcasts circulate forever (Broadcast Storm), saturating 100% link bandwidth and constantly flipping switch MAC address tables (`MAC Flapping`) within seconds!",
    },
    {
      q: "Why must **Native VLAN** match on both ends of an 802.1Q trunk—and what happens when they mismatch (`VLAN 1` vs `VLAN 99`)?",
      a: "Untagged frames sent over Native VLAN `1` arrive at the peer switch and get injected silently into `VLAN 99` (**VLAN Hopping** security risk + STP loop anomalies). Disable unused default VLAN 1 and match a dedicated unused Native VLAN across trunks.",
    },
    {
      q: "In **ACL** troubleshooting, why does applying an Extended ACL close to the **Source** make better network design than near the **Destination**?",
      a: "Extended ACLs match both Source/Dest IP + Ports, so placing them near the source drops unauthorized traffic immediately before it wastes WAN/backbone hops (whereas Standard ACLs match only Source IP and must go near Destination to avoid breaking everything else!).",
    },
    {
      q: "How many usable host IPs exist in a `/29` vs `/30` subnet—and why do `/31` point-to-point router links save IPs (`RFC 3021`)?",
      a: "`/30` gives 4 total IPs (`2` usable after network + broadcast); `/29` gives 8 total (`6` usable). Point-to-point serial/fiber router links require no broadcast, so RFC 3021 `/31` lets both IPs serve as hosts (`0` wasted!).",
    },
    {
      q: "What causes **Router-on-a-Stick** (`Subinterfaces`) bottlenecking compared to a Layer-3 Switch SVI (`ip routing`)?",
      a: "Router-on-a-Stick pushes all inter-VLAN traffic up and back down a single physical trunk cable (halving effective bandwidth), whereas a Layer-3 switch routes between local SVIs at wire speed inside ASIC hardware.",
    },
    {
      q: "Why does **PortFast + BPDU Guard** belong ONLY on access ports connected to PCs/printers, never inter-switch links?",
      a: "`PortFast` skips STP's 30-second Listening/Learning states so DHCP doesn't time out on boot; `BPDU Guard` immediately `err-disables` the port if someone plugs an unauthorized hub/switch sending BPDUs, preventing rogue loops.",
    },
    {
      q: "How does **PAT (NAT Overload)** distinguish 500 office laptops sharing one public IP simultaneously?",
      a: "PAT maps each private `Source IP : Source Port` to a unique temporary public `Source Port` in the router's NAT translation table so return packets route cleanly back to the exact laptop.",
    },
  ],
  cybersecurity: [
    {
      q: "Why does **SIEM Correlation** detect credential-stuffing or lateral movement attacks that individual Firewall 'Allow' logs miss completely?",
      a: "Each single failed login or valid SMB session looks normal in isolation. A SIEM correlates across endpoints, AD/Entra logs, and DNS (e.g., 50 failed logins across accounts from one TOR IP followed by a 3 AM `powershell -enc` execution -> impossible travel alert).",
    },
    {
      q: "What is the critical security difference between **Authentication (AuthN)**, **Authorization (AuthZ)**, and why does BOLA/IDOR remain OWASP API #1?",
      a: "AuthN verifies identity (valid JWT); AuthZ checks permissions per object (`user.id === order.ownerId`). BOLA/IDOR happens when an authenticated user simply swaps `/orders/101` -> `/orders/102` and the backend trusts login without verifying resource ownership.",
    },
    {
      q: "Why is **Hashing + Salt (Argon2id / bcrypt)** mandatory for passwords instead of AES encryption or fast SHA-256?",
      a: "AES is reversible (if key leaks, all passwords leak!), and fast unsalted SHA-256 lets GPUs crack billions of hashes/sec + precomputed rainbow tables. Slow memory-hard per-user salted hashes (`Argon2id`/`bcrypt`) defeat brute-force and rainbow tables cleanly.",
    },
    {
      q: "How does **Zero Trust Architecture** change perimeter defense when employees work remotely on SaaS + cloud?",
      a: "Traditional VPN castles trusted every device inside `10.0.0.0/8` once connected. Zero Trust assumes breach ('never trust, always verify'), continuously enforcing device posture, MFA identity, least-privilege micro-segmentation, and mTLS per request.",
    },
    {
      q: "In **SOC Incident Response**, why must you NEVER immediately power off or wipe a suspected compromised Linux/Windows server before triage?",
      a: "Pulling the power plug destroys volatile RAM evidence (injected fileless malware, decrypted C2 keys, open network sockets, running processes)! Snapshot memory/disk forensics and **network-isolate** the host first.",
    },
    {
      q: "How does **DNS Tunneling** bypass strict HTTP firewalls—and how do SOC analysts spot it in Wireshark/DNS logs?",
      a: "Even when outbound HTTP/SSH is blocked, internal DNS resolvers still forward TXT/A queries externally! Analysts spot tunneling via abnormally long base64/hex subdomains (`aGVsbG8...evil.com`), high Shannon entropy, and unusual query volume spikes.",
    },
    {
      q: "Why can storing sensitive tokens in Cookies WITHOUT `SameSite` and CSRF protection expose authenticated users even over HTTPS?",
      a: "Browsers attach cookies *automatically* to cross-origin form POSTs or requests from malicious tabs (**CSRF**). Setting `HttpOnly; Secure; SameSite=Lax/Strict` + anti-CSRF tokens closes both XSS cookie theft and cross-site request forgery.",
    },
    {
      q: "What is **Defense in Depth** during a ransomware email phishing attempt—how do multiple layers stop escalation?",
      a: "SPF/DKIM/DMARC blocks spoofed sender domains -> Email Gateway sandboxes macro attachments -> EDR blocks anomalous `vssadmin delete shadows` behavior -> Least-Privilege stops lateral admin spread -> **Immutable Offline/Air-gapped Backups** guarantee clean recovery.",
    },
    {
      q: "What is the key difference between a **Vulnerability Scan** (Nessus/OpenVAS), a **Penetration Test**, and a **Red Team Exercise**?",
      a: "Vulnerability scans automate signature checks for known CVEs; Pentesting manually chains flaws to prove exploitability and impact within scope; Red Teaming simulates covert persistent adversaries testing *detection and SOC response* end-to-end.",
    },
    {
      q: "Why does **Content-Security-Policy (CSP)** mitigate Stored XSS impact even when an input sanitizer misses a novel SVG/script payload?",
      a: "Strict CSP (`script-src 'self' 'nonce-...'`) instructs browsers to refuse executing inline `<script>` tags or loading untrusted external domains—neutralizing payload execution and exfiltration.",
    },
  ],
  "ethical-hacking": [
    {
      q: "Why does **Parameterized Queries (Prepared Statements)** stop SQL Injection (`' OR 1=1--`) completely, whereas basic regex keyword blacklists fail?",
      a: "Blacklists (`strip 'UNION'`) break on mixed case, URL encoding, comments (`UN/**/ION`), or hex literals! Prepared Statements transmit SQL structure and user data separately so the DB engine NEVER parses user input as executable SQL syntax.",
    },
    {
      q: "How does **SSRF (Server-Side Request Forgery)** let an attacker compromise an AWS/GCP cloud server just from a 'Fetch Avatar URL' feature?",
      a: "If the backend fetches arbitrary user URLs (`http://169.254.169.254/latest/meta-data/iam/security-credentials/`), it reaches the cloud internal IMDS metadata service and steals temporary IAM credentials! Block private RFC-1918/link-local IPs, enforce IMDSv2 (session header required), and whitelist allowed hostnames.",
    },
    {
      q: "In **Nmap** reconnaissance, why does a **SYN Half-Open Scan (`-sS`)** require root privileges yet stay stealthier and faster than TCP Connect (`-sT`)?",
      a: "`-sS` crafts raw SYN packets and immediately tears down via `RST` upon receiving `SYN-ACK` without finishing the 3-way TCP handshake—avoiding some application-layer socket connection logs and finishing rapidly.",
    },
    {
      q: "Why is **Stored XSS** far more dangerous than **Reflected XSS**, and how does **DOM-based XSS** bypass Web Application Firewalls (WAF) completely?",
      a: "Stored XSS persists inside the DB and executes automatically for every admin/visitor; Reflected requires tricking a click on a crafted URL. DOM-based XSS reads URL hash `#payload` exclusively inside client JS (`innerHTML`), never even sending the payload across the network to the server WAF!",
    },
    {
      q: "When auditing **JWT Authentication** in Burp Suite, what are the classic `alg: none` and `RS256 -> HS256` algorithm confusion attacks?",
      a: "Poorly configured JWT libs trusting the token header's `alg` let attackers either forge unsigned `alg: none` tokens OR sign an `HS256` token using the server's *public* RSA certificate as the symmetric HMAC secret! Always pin expected algorithms explicitly server-side (`algorithms: ['RS256']`).",
    },
    {
      q: "How do **Path Traversal** payloads (`../../../../etc/passwd`) bypass naive `str.replace('../', '')` defenses?",
      a: "Non-recursive replacement turns `....//` cleanly back into `../`! Always canonicalize paths via `path.resolve()`, verify `resolved.startsWith(allowedBaseDir)`, and never concatenate raw filenames.",
    },
    {
      q: "Why does **Blind SQL Injection** (Time-Based / Boolean-Based) require slow character-by-character inference when error messages are hidden?",
      a: "Even with `500` stack traces suppressed, an attacker can ask true/false latency questions (`IF(SUBSTR(pass,1,1)='a', SLEEP(3), 0)`) and leak database contents bit by bit via response timing.",
    },
    {
      q: "What is **ARP Spoofing (MITM)** on local unsegmented Wi-Fi/LANs—and how do Dynamic ARP Inspection (DAI) + HTTPS HSTS stop it?",
      a: "Attackers broadcast forged ARP replies claiming their MAC owns the default gateway IP, intercepting local LAN frames. Switches with DHCP Snooping + DAI drop spoofed ARP replies, while TLS/HSTS rejects forged certificates.",
    },
    {
      q: "In **Privilege Escalation** on Linux pentests, why do `SUID` binaries (`find`, `vim`, `python`) or `sudo -l` `NOPASSWD` entries give instant root shells?",
      a: "An `SUID` executable runs with its file owner's (`root`) privileges; binaries supporting shell escapes (`!sh` in `vim` or `find . -exec /bin/sh -p \\;`) inherit root EUID directly unless restricted cleanly.",
    },
    {
      q: "Why is written **Rules of Engagement (RoE)** + Authorization Scope mandatory before running even passive-looking scans on client targets?",
      a: "Scanning or testing outside authorized IPs/domains is illegal under IT/Cyber laws regardless of intent, and aggressive scanners can trigger outage alerts or WAF lockouts on shared third-party SaaS hosts.",
    },
  ],
};
