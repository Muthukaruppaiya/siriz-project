import { Link } from "react-router-dom"
import { useTitle } from "../useTitle"

export default function MeetDesigner() {
  useTitle("Meet a Designer")

  return (
    <section className="meet-page" data-header="light" data-tone="light">
      <div className="meet-panel">
        <h1>Meet a Designer</h1>
        <div className="meet-grid">
          <img src="/meet-designer.jpg" alt="A Siriz designer meeting a client for a free consultation" />
          <div className="meet-copy">
            <p>
              Are you dreaming of transforming your space but don&apos;t know where to start? Siriz
              Interiors offers a free online consultation to help you envision your dream interior.
              With 11 years of experience, our professional team will guide you through every step of
              the process, ensuring your space reflects your style and meets international standards.
            </p>
            <p>
              During the consultation, our experts will discuss your ideas, preferences, and
              requirements. We will provide initial design concepts and practical advice on how to
              bring your vision to life. Our goal is to make the design process seamless and
              enjoyable for you.
            </p>
            <p>
              Sign up for a free online consultation today and take the first step towards creating a
              space that is uniquely yours. Let Siriz Interiors help you turn your dream into reality.
            </p>
            <Link className="meet-book" to="/contact">
              Book Your Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
