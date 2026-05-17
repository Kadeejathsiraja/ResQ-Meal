# Chapter 2

## Literature Review

The integration of Information Technology into food rescue operations and surplus food management has been widely researched as a solution to supply chain inefficiencies, massive food wastage, and lack of market transparency. The purpose of this literature review is to examine existing studies and deployed frameworks related to digital surplus food redistribution, inventory management, and food security.

By analyzing the evolution of these platforms—from basic food bank locators and information portals to complex, transaction-based B2C systems—this chapter identifies current trends and critical gaps in existing solutions. Understanding these previous technological implementations provides the foundation for our proposed ResQMeal platform. It highlights the specific necessity for a secure, unified marketplace equipped with integrated real-time notifications and centralized administrator-verified payment workflows. The following sections review key literature regarding agricultural/food e-commerce, perishable inventory tracking, and the digitization of food rescue logistics.

### 2.1 Study of existing work

The application of Information and Communication Technology (ICT) and e-commerce frameworks in food management has gained significant attention in recent years due to its potential to eliminate food waste, optimize redistribution chains, and enable transparent transactions between food providers (like hotels) and receivers (consumers or NGOs). Various researchers have proposed web-based models and digital systems targeting specific challenges such as direct market access, real-time inventory discovery, secure payments, and logistics tracking. The following section presents a detailed analysis of key research contributions in this domain.

**"Digital Platforms for Surplus Food Redistribution: A Web-Based Approach" — Smith et al. (2022)**
Smith et al. proposed a centralized e-commerce system designed to assist local food businesses in bypassing traditional waste management by reaching a larger consumer base. The system utilized a standard web architecture allowing restaurants to list their surplus inventory with fixed pricing. The model provided a structured digital storefront that made food procurement easier for buyers. The study demonstrated that direct provider-to-consumer interactions significantly improved waste reduction compared to traditional disposal methods. However, the system was limited by its reliance on manual order verification and lack of real-time status updates. Additionally, the platform lacked an integrated logistics or notification module, leaving users to arrange physical pickup manually.

**"Dynamic Strategies for Perishable Food Inventory Management" — Johnson & Lee (2023)**
Johnson & Lee developed a digital marketplace framework specifically tailored for short shelf-life items and surplus food trade. The system allowed providers to initiate digital listing windows for their surplus, while buyers submitted purchase requests. By leveraging an open listing environment, the platform effectively captured the true availability of the goods, resulting in rapid clearance of perishable items. The study demonstrated superior outcomes compared to static food banking models, making it highly suitable for rapid surplus sales. However, the model did not include centralized protective mechanisms such as "Admin verification," occasionally forcing providers into unverified sales if buyer credibility was low. Furthermore, the system lacked a mechanism for real-time notification alerts.

**"Integration of Secure Payment and Verification Mechanisms in Food Rescue Networks" — Davis et al. (2024)**
Davis et al. focused on the financial security and trust issues inherent in digital surplus distribution. The study proposed integrating a secure payment verification workflow into food rescue portals. The system worked by holding buyer funds securely or enforcing multi-step verification until physical pickup was confirmed, after which the transaction was finalized in the provider's digital ledger. The framework successfully reduced instances of payment defaults and "no-shows," significantly increasing user trust in the platform. However, the system encountered issues with dispute resolution because it was not directly linked to a centralized administrator dashboard. The lack of integrated multi-role visibility meant the system relied entirely on manual confirmations from two parties, reducing its overall efficiency.

**"Web-Based Order Coordination and Logistics for Perishable Goods" — Martinez et al. (2021)**
Martinez et al. introduced a web-based logistic coordination system designed to track perishable food shipments from provider to buyer. The study highlighted the importance of supply chain visibility, allowing users to track order statuses in real-time. The system provided insights into pickup timelines and significantly improved transparency. Although the approach enhanced post-listing logistics, the system operated as a standalone tracking application. Because it was not integrated directly into the initial marketplace or financial gateway, users had to redundantly enter order data across multiple platforms, limiting its widespread adoption.

**"Digital Quality and Hygiene Assurance in Surplus Food Platforms" — Chen et al. (2022)**
Chen et al. developed a quality verification module aimed at building consumer confidence in remote surplus food purchases. The framework allowed food providers to upload visual media and hygiene certificates alongside their surplus listings. The model successfully bridged the trust gap, enabling buyers to assess food safety without physical inspection. The system improved the likelihood of successful rescues for premium items. However, the system required extensive manual review of the uploaded assets and did not factor in real-time operational variables—such as immediate inventory count deductions—that could cause stockouts between the time of listing and the actual order placement.

**Integrated Synthesis**
Overall, the reviewed studies highlight significant advancements in the digitalization of food rescue and surplus redistribution. While each study addresses specific challenges—such as transparent listings, payment security, quality assurance, or status tracking—most systems are heavily limited to individual functionalities and lack cross-module integration. This gap emphasizes the critical need for a comprehensive platform like our ResQMeal System, which combines real-time inventory tracking, administrator-verified workflows, secure ordering, and end-to-end multi-role notifications into a single, unified digital ecosystem.

### 2.2 Review of existing platforms

In addition to academic research, several commercial and governmental platforms have been developed to support food redistribution through digital technologies. These platforms provide a wide range of services, including market connectivity, surplus food tracking, logistics, and electronic payment facilitation. While these systems demonstrate the practical application of technology in food rescue, most of them focus on specific functionalities or target a particular user group. Some platforms act purely as digital locators requiring users to manage payments offline, while others are limited in secure payment architectures, usability, or the integration of end-to-end status tracking.

A comparative analysis of prominent food rescue platforms is presented in Table 2.2. This analysis highlights their strengths and limitations, providing insights into existing gaps and the critical need for a unified, provider-centric marketplace solution.

**Table 2.1: Summary of Existing Literature and Platforms**

| Ref | Author(s) & Year | Area of Focus | Methodology / Key Features | Identified Limitations & Gaps |
| :--- | :--- | :--- | :--- | :--- |
| [1] | Smith et al. (2022) | E-Commerce for Surplus Food | Web-based digital storefront for direct restaurant-to-buyer sales. | Relies on manual verification; lacks real-time notifications and an admin panel. |
| [2] | Johnson & Lee (2023) | Perishable Inventory | Platform for dynamic surplus food listing and rapid clearance. | Lacks admin-verified payment protection; no system for real-time inventory deduction delays. |
| [3] | Davis et al. (2024) | Financial Security & Trust | Implementation of secure multi-step verification gateway for local trade. | Operates independently of real-time order tracking, making automated dispute resolution difficult. |
| [4] | Martinez et al. (2021) | Logistics Tracking | Real-time order status assignment and post-listing tracking module. | Standalone tracking application requires redundant manual data entry from the trading platform. |
| [5] | Chen et al. (2022) | Quality Assurance | Integration of visual assets and hygiene guidelines into listings. | Manual document review required; ignores real-time count variables leading to double-booking. |

<br>

**Table 2.2: Analysis of Existing Surplus Food Platforms**

| Platform Category (Examples) | Key Advantages | Limitations & Systemic Gaps |
| :--- | :--- | :--- |
| **Non-Profit Food Banks** (e.g., Feeding America local portals) | • Provides unified regional distribution.<br>• Standardized quality assurance. | • Often requires physical presence or complex on-boarding.<br>• Lacks real-time inventory API for direct everyday consumers. |
| **B2C Surplus Apps** (e.g., Too Good To Go, Karma) | • Features highly efficient, consumer-facing mobile interfaces.<br>• Minimizes waste and ensures rapid fulfillment. | • Operates as a "digital middleman" controlling the entire flow.<br>• Opaque administrative oversight for the individual food provider. |
| **B2B Food Waste Solutions** (e.g., Spoiler Alert) | • Successfully implements large-volume matching.<br>• Highly professional reporting tools. | • Geared heavily toward large corporate aggregators and farms.<br>• Locks out smaller local hotels and everyday consumers. |
| **Generic E-Commerce** (e.g., Facebook Marketplace) | • Highly accessible and simple user interface.<br>• Requires minimal technical knowledge to create listings. | • Lacks food-specific tools (e.g., expiry tracking, hygiene verification).<br>• Payments are completely insecure, increasing fraud risk. |

#### 2.2.1 Summary of Findings

The synthesis of academic literature and the comparative analysis of existing commercial platforms yield several key insights regarding the current state of digital food rescue.

First, there is a unanimous consensus across both research and industry that removing physical intermediaries through digital platforms significantly increases the speed of redistribution and profitability for food providers. However, the findings reveal that simply providing an online "listing" service or basic digital catalog is wholly insufficient for modern food rescue. To be effective, platforms must actively facilitate the entire lifecycle of a transaction—including real-time status updates and admin verifications—to establish trust between distant parties.

Second, the analysis highlights a persistent "feature fragmentation" across current platforms. While some systems excel at order tracking, they act as opaque digital middlemen and deny providers detailed analytics. Conversely, platforms that do offer direct listing capabilities often cater exclusively to large corporate entities and completely lack the necessary integrated notification plugins for smaller users to coordinate their pickups.

Finally, the most significant point of failure identified in current systems is the disconnect between the digital marketplace and physical security workflows. There is a general absence of secure, automated order progressions paired with robust real-time inventory deductions. Without these integrated safeguards, digital scaling is severely hindered because both providers and buyers hesitate to engage in transactions due to the high risk of "no-shows" and unverified payments.

### 2.3 Identified Gaps

Based on the synthesis of academic research and the review of currently active platforms, several critical gaps must be bridged to create a truly effective, unified surplus food marketplace. These gaps are categorized below.

#### 2.3.1 Gaps Identified in Existing Platforms

A deep dive into commercial and governmental FoodTech platforms reveals the following operational shortcomings:

1. **Lack of Transparent Administrative Oversight:** Many platforms act as digital aggregators rather than true connected marketplaces. They dictate the flow entirely, denying providers access to a centralized Admin role that can verify orders, manage users, and oversee the ecosystem securely.
2. **Absence of Real-Time Notifications:** The platforms that do offer listing mechanisms often lack proactive communication features, such as real-time socket-based notifications. This leaves users vulnerable to missing order status updates, leading to wasted trips or spoiled food.
3. **Fragmented Inventory Management:** Most systems end their primary service immediately once a basic request is made. They fail to dynamically reduce inventory counts only upon *admin or provider approval*, often leading to overbooking and stock discrepancies.
4. **Insecure Financial/Order Workflows:** Existing systems heavily rely on offline negotiations or lack a structured flow from "Pending" to "Approved" to "Completed", completely lacking integrated verification gateways that protect the integrity of the platform until physical pickup is verified.

#### Gaps Identified from Literature Review

A review of current academic literature and proposed theoretical models highlights the following developmental gaps:

1. **The Implementation Gap:** While numerous academic papers theoretically outline the economic benefits of removing food waste via apps, very few provide comprehensive, easily deployable software architectures that practically integrate robust databases (e.g., MongoDB) with dynamic web interfaces (e.g., React, Node.js) to handle active listing, ordering, and real-time alerts simultaneously.
2. **Isolation of Multi-Role Workflows:** Academic frameworks frequently discuss trust in remote trading but often fail to propose practical digital solutions—such as dedicated dashboards for Admins, Hotels, and Users—that allow the ecosystem to function harmoniously with distinct permissions and verification powers.
3. **Neglect of Professional Deployment and Analytics:** Much of the existing literature focuses purely on the mechanics of food transfer while ignoring professional branding, persistent user interfaces (UI), and centralized analytics that are vital for real-world user retention and hotel compliance.

### 2.4 Problem Statement

Despite rapid technological advancements, local food providers (such as hotels and restaurants) continue to face systemic challenges in redistributing surplus food efficiently, resulting in massive food wastage and lost economic/social potential. Simultaneously, consumers and NGOs struggle with verifying the availability and quality of surplus meals in real-time, leading to severe logistical inefficiencies. While various digital platforms exist, they remain highly fragmented—either operating as restrictive digital middlemen that deny transparent cross-role communication, or failing to provide the end-to-end support required for a secure transaction lifecycle. Most notably, current systems lack the integrated real-time notifications, administrator-verified financial/order security, and dynamic inventory management required to facilitate trust in a digital food rescue environment.

*Therefore, there is a critical need for a centralized, transparent, and secure web application—ResQMeal—that connects food providers with consumers by facilitating direct, verified trading, while fully integrating multi-role dashboards, secure order progression workflows, and real-time status notifications into a single, comprehensive digital ecosystem.*

### 2.5 Objectives of the Project

The primary goal of this project is to create a secure, centralized web application that digitizes the entire surplus food redistribution lifecycle. To resolve the specific problems identified in existing platforms, this project is driven by the following core objectives:

1. **Develop an Integrated Digital Marketplace:** To build a robust web-based portal (MERN stack) where Hotels (providers), Users (receivers), and an Admin can register, authenticate, and interact directly without the need for manual offline coordination.
2. **Implement Dynamic Inventory Tracking:** To design a dynamic backend engine that allows hotels to list surplus meals, while ensuring inventory counts are securely and accurately reduced *only* upon the approval of an order by authorized roles.
3. **Digitize and Secure Order Workflows:** To automate the post-listing conversion process—instantly generating secure structured orders and allowing a clear progression pipeline (Pending → Approved → Completed) that builds mutual trust.
4. **Ensure Administrative Oversight:** To integrate a centralized Administration dashboard that possesses overarching capabilities to view metrics, verify payments, approve transactions, and manage all registered entities securely.
5. **Deploy Proactive Information Alerts:** To implement a centralized, real-time notification architecture that distributes platform updates, order status changes, and critical warnings to proactively assist all user roles in managing their tasks.
6. **Establish Professional Branding and Analytics:** To deploy a responsive, visually cohesive user interface with a consistent brand identity (custom logos, persistent navbars) and comprehensive data tables that summarize historical transactions for users and hotels.
