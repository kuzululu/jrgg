import { Helmet } from "react-helmet-async"
import SkillProgressBar from "../shared/components/SkillProgresBar"
import HomeBanner from "../shared/components/BannerHome"

const HomePage = () => {

  return (
    <>

      <Helmet>
        <title>React Webpage Portfolio | Home</title>
      </Helmet>

      {/* Services Section - Skipped for brevity */}

      <hr className="border border-2 border-light" />

      <div className="container-fluid text-light mb-md-5 mb-lg-5 mb-4">
        <div className="row">

          <div className="col-md-8 col-lg-8 mb-md-0 mb-lg-0 mb-4">

            <h4 className="text-center">
              Freelance Web Developer &amp; Network Specialist | Responsive Websites, Reliable Networks
            </h4>

            <p className="home-intro">
              Hi! I’m a passionate freelance web developer with strong experience
              in building responsive, user-friendly websites using the latest
              web technologies. I also design, configure, and maintain reliable
              network and IT infrastructure setups for offices and growing
              businesses. I specialize in:
            </p>

            <code className="about-me-list text-light fw-bolder">
              <ul>
                <li>
                  <span className="fw-bolder">Frontend:</span>
                  HTML5, CSS3, JavaScript, jQuery, Bootstrap
                </li>

                <li>
                  <span className="fw-bolder">Backend:</span>
                  PHP + MySQL
                </li>

                <li>
                  <span className="fw-bolder">Frameworks:</span>
                  CodeIgniter, Laravel
                </li>

                <li>
                  <span className="fw-bolder">Modern Development:</span>
                  Comprehensive skills in <span>ReactJS</span> for dynamic,
                  fast-loading UIs
                </li>

                <li>
                  <span className="fw-bolder">Networking:</span>
                  Cisco Router and Switch Configuration, VLAN and Trunking,
                  Inter-VLAN Routing, OSPF, NAT/PAT and ACL
                </li>

                <li>
                  <span className="fw-bolder">Network Security:</span>
                  Fortinet FortiGate firewall setup and maintenance,
                  UniFi network administration
                </li>

                <li>
                  <span className="fw-bolder">IT Infrastructure:</span>
                  Windows administration, system deployment and maintenance,
                  hardware and software troubleshooting
                </li>
              </ul>
            </code>

            <p className="home-intro">
              I develop responsive websites that load faster, perform better,
              and look great on all devices. Whether it’s a static website
              at an affordable price or a custom dynamic application, I’m
              committed to delivering clean, optimized, and scalable
              solutions tailored to your needs.
            </p>

            <p className="home-intro">
              Beyond the web, I set up enterprise-style networks that are
              secure, organized, and built to grow with your business, from
              VLAN segmentation and routing to firewall policies and
              wireless coverage.
            </p>

            <p className="home-outro">
              Let’s bring your ideas to life with clean code, modern design,
              and a network you can depend on!
            </p>

          </div>

          <div className="col-md-4 col-lg-4">
            <h4 className="text-center">Projects</h4>
            <HomeBanner />
          </div>

        </div>
      </div>

      <div className="container-fluid text-light mb-4">

        <div className="row mb-md-3 mb-lg-3 mb-2">
          <div className="col-md-12 col-lg-12">
            <h1 className="text-center text-uppercase animate__animated animate__fadeIn animate__infinite infinite animate__slow">
              My Skills
            </h1>
          </div>
        </div>

        <hr />

        {/* Web Development */}

        <div className="row">
          <div className="col-md-12 col-lg-12">
            <h3 className="text-center">Web Development</h3>
          </div>
        </div>

        <hr />

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="HTML" percent={100} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="CSS" percent={95} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="JavaScript" percent={90} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="ReactJS" percent={80} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="MySQL" percent={90} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="PHP" percent={99} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="CodeIgniter" percent={75} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="Laravel" percent={75} />
          </div>
        </div><hr />

        {/* Networking & Infrastructure */}

        <div className="row">
          <div className="col-md-12 col-lg-12">
            <h3 className="text-center">Networking &amp; Infrastructure</h3>
          </div>
        </div><hr />
        
        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="Cisco Router Configuration" percent={90} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="Cisco Switch Configuration" percent={90} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="VLAN and Trunking" percent={95} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="Inter-VLAN Routing" percent={95} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="DHCP Configuration" percent={95} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="Static Routing and OSPF" percent={95} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="NAT/PAT and ACL" percent={85} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="Fortinet FortiGate" percent={85} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="UniFi Network Administration" percent={90} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="Network Troubleshooting" percent={90} />
          </div>
        </div><hr />

        {/* IT Systems & Technical Support */}

        <div className="row">
          <div className="col-md-12 col-lg-12">
            <h3 className="text-center">IT Systems &amp; Technical Support</h3>
          </div>
        </div><hr />

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="Hardware and Software Troubleshooting" percent={95} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="Windows Administration" percent={85} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="IT Infrastructure Support" percent={95} />
          </div>

          <div className="col-md-6 col-lg-6">
            <SkillProgressBar skill="System Deployment and Maintenance" percent={90} />
          </div>
        </div>

      </div>

    </>
  )
}

export default HomePage
