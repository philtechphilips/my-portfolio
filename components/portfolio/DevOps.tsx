import Image from 'next/image';
import { POSTS, TERRAFORM_URL, VPSPILOT_URL, X_URL } from '@/app/data/portfolio';
import LiveSection from './LiveSection';
import Rows from './Rows';
import Story from './Story';
import { Arrow, Eyebrow, Grain, Heading } from './primitives';

function Caption({ name, desc, meta }: { name: string; desc: string; meta: string }) {
  return (
    <div className="pf-ops-caption">
      <div>
        <h4>{name}</h4>
        <Arrow size={13.71} />
      </div>
      <p>{desc}</p>
      <small>{meta}</small>
    </div>
  );
}

export default function DevOps() {
  return (
    <LiveSection id="devops" className="pf-devops pf-dark">
      <div aria-hidden className="pf-hill pf-devops-hill" />
      <Grain />
      <div className="pf-shell">
        <header className="pf-split">
          <div>
            <Eyebrow>DEVOPS</Eyebrow>
            <Heading lead="Build it, ship it," rest="run it" />
          </div>
          <p className="pf-lead">
            I don’t stop at building the product. I also run the pipelines, clusters, cloud infrastructure and monitoring
            that keep it live.
          </p>
        </header>

        <Story />

        <div>
          <div className="pf-split">
            <Heading as="h3" className="pf-h3" lead="DevOps" rest="projects" />
            <p className="pf-lead">Things I built to deploy, provision and watch over servers.</p>
          </div>
          <div className="pf-ops-cards">
            <a className="pf-ops-card" href={VPSPILOT_URL} target="_blank" rel="noopener noreferrer">
              <div className="pf-ops-tile">
                <div aria-hidden className="pf-hill pf-ops-hill" />
                <Image className="pf-ops-shot" src="/images/vpspilot.png" alt="VPSPilot website" width={1920} height={1200} sizes="(max-width: 900px) 90vw, 620px" />
                <Grain />
              </div>
              <Caption
                name="VPSPilot"
                desc="An open-source VPS management platform. It automates server administration, app deployments, database management and monitoring from one dashboard."
                meta="Next.js, FastAPI, Python"
              />
            </a>
            <a className="pf-ops-card" href={TERRAFORM_URL} target="_blank" rel="noopener noreferrer">
              <div className="pf-ops-tile">
                <div aria-hidden className="pf-terminal">
                  <div>
                    <i />
                    <i />
                    <i />
                    main.tf
                  </div>
                  <pre>
                    <b>resource</b> <u>&quot;aws_instance&quot;</u> <u>&quot;web&quot;</u>
                    {` {
  ami           = var.ami
  instance_type = var.instance_type

  tags = {
    Name = `}
                    <u>&quot;web&quot;</u>
                    {`
  }
}

`}
                    <s>$ terraform apply</s>
                    {'\n'}
                    <em>Apply complete! 1 added.</em>
                  </pre>
                </div>
                <Grain />
              </div>
              <Caption
                name="Terraform on AWS"
                desc="Infrastructure as code that provisions EC2 instances on AWS with Terraform."
                meta="Terraform, AWS EC2"
              />
            </a>
          </div>
        </div>

        <div>
          <div className="pf-split">
            <Heading as="h3" className="pf-h3" lead="Notes from" rest="production" />
            <a className="pf-pill is-outline" style={{ minWidth: 229 }} href={X_URL} target="_blank" rel="noopener noreferrer">
              Follow @softwareengng on X
            </a>
          </div>
          <Rows
            className="pf-posts"
            resting={0}
            rows={POSTS.map(({ title, desc, meta, href }) => ({
              key: title,
              href,
              content: (
                <>
                  <h4>{title}</h4>
                  <p className="pf-row-desc">{desc}</p>
                  <p className="pf-row-meta">
                    <span>{meta[0]}</span>
                    <span>{meta[1]}</span>
                  </p>
                  <Arrow size={13.71} />
                </>
              ),
            }))}
          />
        </div>
      </div>
    </LiveSection>
  );
}
