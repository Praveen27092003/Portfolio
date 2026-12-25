import NanlogicalLogo from '../assets/images/experience/nanlogicalLogo.png';
import ZohoLogo from '../assets/images/experience/Zoho-logo.png';
import {InternProject} from './internProjects';
export const Experience = () => {
  return (
    <div id="experience" className="mb-xl-5 mb-4 py-md-5 py-4">
        <div className="d-flex align-items-center justify-content-center pb-5">
            <h1 className="text-center m-3 p-0 fw-bolder experienceHeading heading">Experience</h1>
        </div>
        <div className="container">
            <div className="row">
                <div className="col-xl-2 col-0"></div>
                <div className="col-xl-8 col-12">
                    <div className="experienceContents bg_violet p-xl-5 p-4 py-lg-4 py-5">
                      <div className="row d-flex justify-content-lg-start justify-content-center">
                        <div className="col-lg-8 col-12 ">
                          <h2>Software Development Engineer</h2>
                          <h6>Zoho Corporation (ManageEngine), Chennai</h6>
                          <p><i>07/2025 - Present</i></p>
                        </div>
                        <div className="col-xl-3 col-6">
                          <a href='https://www.zoho.com' target="_blank" rel="noopener noreferrer">
                          <img src={ZohoLogo} alt="Zoho Logo" className="img-fluid nanlogicalLogo" />
                          </a>
                        </div>
                      </div>
                       <p className="pt-3">Working on ManageEngine ServiceDesk Plus, an enterprise IT Service Management (ITSM) product, building and enhancing scalable, maintainable, and high-performance features.</p>
                    </div>
                    <div className="experienceContents bg_violet p-xl-5 p-4 py-lg-4 py-5 mt-4">
                      <div className="row d-flex justify-content-lg-start justify-content-center">
                        <div className="col-lg-8 col-12 ">
                          <h2>Junior Web Developer</h2>
                          <h6>NanLogical Consultancy services Pvt Lmt</h6>
                          <p><i>06/2024 - 08/2024</i></p>
                        </div>
                        <div className="col-xl-3 col-6">
                          <a href='https://www.nanlogical.com' target="_blank" rel="noopener noreferrer">
                          <img src={NanlogicalLogo} alt="Nanlogical Logo" className="img-fluid nanlogicalLogo" />
                          </a>
                        </div>
                      </div>
                       <p className="pt-3">During the 3-month internship, I focused on frontend development, utilizing HTML, CSS, JavaScript, Bootstrap 5.2, and Git for collaborative work. Successfully transformed UI designs into interactive interfaces for 5 projects.</p>
                    </div>
                </div>
                <div className="col-xl-2 col-0"></div>
            </div>
        </div>

        <InternProject />
    </div>
  );
};
