export default function HowWeDecide() {
  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "25px",
        fontFamily: "Arial",
      }}
    >
      <h1>How CloudWise Decides</h1>

      <p>
        CloudWise analyses workload requirements and recommends a suitable cloud
        service model and deployment model using predefined decision rules.
      </p>

      <hr />

      <h2>1. Service Model Selection</h2>

      <h3>IaaS (Infrastructure as a Service)</h3>
      <p>
        If OS-level control is required, CloudWise recommends IaaS because it
        provides control over the operating system and infrastructure.
      </p>

      <h3>SaaS (Software as a Service)</h3>
      <p>
        If OS-level control is not required and the user count is 1000 or more,
        CloudWise recommends SaaS as a ready-to-use software solution.
      </p>

      <h3>PaaS (Platform as a Service)</h3>
      <p>
        If OS-level control is not required and the user count is below 1000,
        CloudWise recommends PaaS because it provides a managed application
        platform.
      </p>

      <hr />

      <h2>2. Deployment Model Selection</h2>

      <h3>Private Cloud</h3>
      <p>
        If data must stay on campus and the user count is below 500, CloudWise
        recommends Private Cloud to meet the data-location requirement.
      </p>

      <h3>Hybrid Cloud</h3>
      <p>
        If data must stay on campus and the user count is 500 or more, CloudWise
        recommends Hybrid Cloud to keep sensitive data on campus while using
        public cloud resources for other workload components.
      </p>

      <h3>Public Cloud</h3>
      <p>
        If there is no campus data restriction, CloudWise recommends Public
        Cloud for flexible cloud resources.
      </p>

      <hr />

      <h2>3. Cost Calculation Rules</h2>

      <ul>
        <li>Target instance utilisation is 70%.</li>
        <li>Minimum one instance is maintained.</li>
        <li>Monthly billing uses 720 hours (30 days).</li>
        <li>Reserved IaaS receives a 40% discount.</li>
        <li>Storage costs ₹2 per GB per month.</li>
        <li>Data transfer costs ₹5 per GB.</li>
        <li>SaaS costs ₹150 per user per month.</li>
        <li>On-premise server cost is amortised over 36 months.</li>
        <li>On-premise maintenance costs ₹3,000 per month per server.</li>
      </ul>

      <hr />

      <h2>4. Elasticity Rules</h2>

      <ul>
        <li>PaaS instance capacity is 150 requests per second.</li>
        <li>
          Target utilisation is 70%, giving 105 requests per second per
          instance.
        </li>
        <li>Minimum one instance is maintained.</li>
        <li>Scale-up takes one hour.</li>
        <li>New instances serve traffic from the next hour.</li>
        <li>
          SLA breaches are reported when available capacity cannot handle
          incoming traffic.
        </li>
        <li>
          Scaling savings are calculated by comparing fixed peak provisioning
          with auto-scaling costs.
        </li>
      </ul>

      <hr />

      <h2>5. Recommendation Priority</h2>

      <ul>
        <li>
          OS-level control takes priority when selecting the service model.
        </li>
        <li>
          Campus data requirements take priority when selecting the deployment
          model.
        </li>
        <li>
          User-count thresholds are used only when the above conditions do not
          override them.
        </li>
      </ul>

      <hr />

      <a href="/">Back to Dashboard</a>
    </main>
  );
}
