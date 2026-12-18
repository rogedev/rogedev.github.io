import React from "react";
import { Link } from "gatsby";
import styled from "styled-components";

import Layout from "../components/Layout";
import HeadScene from "../components/HeadScene";

const Bio = styled.section`
  font-size: 1.6rem;
  line-height: 1.7;

  p {
    margin: 0 0 1.2em;
  }
`;

const IndexPage = () => (
  <Layout>
    <HeadScene />
    <Bio>
      <p>
        Hi, I'm Rogelio — a backend engineer who builds production systems end
        to end, from API and data design through infrastructure and deployment.
      </p>
      <p>
        For 5+ years I've specialized in AWS serverless architecture and
        distributed systems: designing services that scale, keeping them fast
        under load, and owning the infrastructure and CI/CD pipelines that ship
        them.
      </p>
      <p>
        Right now I'm a Software Engineer at{" "}
        <a
          href="https://www.ycombinator.com/companies/pide-directo"
          target="_blank"
          rel="noopener noreferrer"
        >
          PideDirecto (YC S21)
        </a>
        , where I build serverless backend applications on AWS.
      </p>
      <p>
        Outside of work I tinker with Rust, Swift, and my Neovim setup — a few
        of those experiments live on the <Link to="/projects">projects</Link>{" "}
        page.
      </p>
      <p>
        You can find me on{" "}
        <a
          href="https://github.com/rogedev"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>{" "}
        and{" "}
        <a
          href="https://linkedin.com/in/rogedev"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        , or reach me via <a href="mailto:rogeliorivasm@icloud.com">email</a>.
      </p>
    </Bio>
  </Layout>
);

export default IndexPage;

export const Head = () => <title>Rogelio Rivas</title>;
