import { site } from '../data/site';

export default function Contact() {
  return <section className="contact container">
    <h1>Contact<span className="title-dot">.</span></h1>
    <dl className="contact-directory">
      <div><dt><span aria-hidden="true">✉️</span><span className="sr-only">이메일</span></dt><dd>{site.email}</dd></div>
      <div><dt><span aria-hidden="true">📱</span><span className="sr-only">휴대폰</span></dt><dd>{site.phone}</dd></div>
      <div><dt><span className="linkedin-mark" aria-hidden="true">in</span><span className="sr-only">소셜 프로필</span></dt><dd><a className="contact-linkedin" href={site.linkedin}>LinkedIn</a></dd></div>
    </dl>
  </section>;
}
