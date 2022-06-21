import React, { useState, useEffect, useRef } from 'react';
import { Link, useStaticQuery, graphql } from 'gatsby';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { Icon } from '@components/icons';
import { usePrefersReducedMotion } from '@hooks';

const StyledProjectsSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;

  h2 {
    font-size: clamp(24px, 5vw, var(--fz-heading));
  }

  .archive-link {
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
    &:after {
      bottom: 0.1em;
    }
  }

  .projects-grid {
    ${({ theme }) => theme.mixins.resetList};
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    grid-gap: 15px;
    position: relative;
    margin-top: 50px;

    @media (max-width: 1080px) {
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    }
  }

  .more-button {
    ${({ theme }) => theme.mixins.bigButton};
    margin: 80px auto 0;
  }
`;

const StyledProject = styled.li`
  position: relative;
  cursor: default;
  transition: var(--transition);

  @media (prefers-reduced-motion: no-preference) {
    &:hover,
    &:focus-within {
      .project-inner {
        transform: translateY(-7px);
      }
    }
  }

  a {
    position: relative;
    z-index: 1;
  }

  .project-inner {
    ${({ theme }) => theme.mixins.boxShadow};
    ${({ theme }) => theme.mixins.flexBetween};
    flex-direction: column;
    align-items: flex-start;
    position: relative;
    height: 100%;
    padding: 2rem 1.75rem;
    border-radius: var(--border-radius);
    background-color: var(--light-navy);
    transition: var(--transition);
  }

  .project-top {
    ${({ theme }) => theme.mixins.flexBetween};
    margin-bottom: 15px;

    .folder {
      color: var(--purple);
      svg {
        width: 40px;
        height: 40px;
      }
    }

    .project-links {
      display: flex;
      align-items: center;
      margin-right: -10px;
      color: var(--light-slate);

      a {
        ${({ theme }) => theme.mixins.flexCenter};
        padding: 5px 7px;

        &.external {
          svg {
            width: 22px;
            height: 22px;
            margin-top: -4px;
          }
        }

        svg {
          width: 20px;
          height: 20px;
        }
      }
    }
  }

  .project-title {
    margin: 0 0 10px;
    color: var(--lightest-slate);
    font-size: var(--fz-xxl);

    a {
      position: static;

      &:before {
        content: '';
        display: block;
        position: absolute;
        z-index: 0;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
      }
    }
  }

  .project-description {
    color: var(--light-slate);
    font-size: 17px;

    a {
      ${({ theme }) => theme.mixins.inlineLink};
    }
  }

  .project-tech-list {
    display: flex;
    align-items: flex-end;
    flex-grow: 1;
    flex-wrap: wrap;
    padding: 0;
    margin: 20px 0 0 0;
    list-style: none;

    li {
      font-family: var(--font-mono);
      font-size: var(--fz-xxs);
      line-height: 1.75;

      &:not(:last-of-type) {
        margin-right: 15px;
      }
    }
  }
`;

const StyledTabList = styled.div`
  display: flex;
  align-items: flex-end;
  flex-grow: 1;
  flex-wrap: wrap;
  padding: 0;
  margin: 20px 0 0 0;
  list-style: none;

  li {
    font-family: var(--font-mono);
    font-size: var(--fz-xxs);
    line-height: 1.75;

    &:not(:last-of-type) {
      margin-right: 15px;
    }
  }

  // position: relative;
  // z-index: 3;
  // display: flex;
  // overflow-y: visible;
  // width: calc(70%);
  // padding: 0;
  // margin: 0;
  // list-style: none;

  // @media (max-width: 600px) {
  //   display: flex;
  //   overflow-y: visible;
  //   width: calc(70%);
  //   padding-left: 20px;
  //   margin-left: -20px;
  //   margin-bottom: 10px;
  // }
  // @media (max-width: 480px) {
  //   width: calc(100% + 5px);
  //   padding-left: 10px;
  //   margin-left: -15px;
  // }

  // li {
  //   &:first-of-type {
  //     @media (max-width: 600px) {
  //       margin-left: 50px;
  //     }
  //     @media (max-width: 480px) {
  //       margin-left: 25px;
  //     }
  //   }
  //   &:last-of-type {
  //     @media (max-width: 600px) {
  //       padding-right: 50px;
  //     }
  //     @media (max-width: 480px) {
  //       padding-right: 25px;
  //     }
  //   }
  // }
`;

const StyledTab = styled.li`
  ${({ theme }) => theme.mixins.link};
  display: flex;
  align-items: center;
  width: max-content;
  height: var(--tab-height);
  padding: 0 15px;
  margin: 3px;
  border-bottom: 2px solid var(--lightest-navy);
  // background-color: transparent;
  background-color: var(--light-navy);
  color: ${({ isActive }) => (isActive ? 'var(--purple)' : 'var(--slate)')};
  font-family: var(--font-mono);
  font-size: var(--fz-xs);
  text-align: center;
  white-space: nowrap;

  @media (max-width: 768px) {
    padding: 0 15px 2px;
  }
  @media (max-width: 600px) {
    ${({ theme }) => theme.mixins.flexCenter};
    min-width: 120px;
    padding: 0 15px;
    // border-left: 0;
    // border-bottom: 2px solid var(--lightest-navy);
    // text-align: center;
  }

  &:hover,
  &:focus {
    background-color: var(--light-navy);
    border-bottom: 2px solid var(--purple);
  }
`;

const Projects = () => {
  const data = useStaticQuery(graphql`
    query {
      projects: allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/projects/" }
          frontmatter: { showInProjects: { ne: false } }
        }
        sort: { fields: [frontmatter___date], order: DESC }
      ) {
        edges {
          node {
            frontmatter {
              title
              tech
              github
              external
            }
            html
          }
        }
      }
    }
  `);

  const [showMore, setShowMore] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  // const [tabFocus, setTabFocus] = useState(null);
  // const tabs = useRef([]);
  const revealTitle = useRef(null);
  const revealArchiveLink = useRef(null);
  const revealProjects = useRef([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealTitle.current, srConfig());
    sr.reveal(revealArchiveLink.current, srConfig());
    revealProjects.current.forEach((ref, i) => sr.reveal(ref, srConfig(i * 100)));
  }, []);

  const GRID_LIMIT = 6;
  const projects = data.projects.edges.filter(({ node }) => node);
  const firstSix = projects.slice(0, GRID_LIMIT);

  // const projectsToShow = showMore ? projects : firstSix;
  let projectsToShow = showMore ? projects : firstSix;

  const [nodeData, setNodeData] = useState(projectsToShow);

  const onClickShowMore = () => {
    setShowMore(!showMore);

    projectsToShow = !showMore ? projects : firstSix;
    setNodeData(projectsToShow);
  };

  const filterResult = catItem => {
    const result = data.projects.edges.filter(curItem =>
      curItem.node.frontmatter.tech.includes(catItem),
    );
    setActiveTab(catItem);
    setNodeData(result);
  };

  // creat new tech categories without duplicates
  const techCategories = projects.reduce(
    (acc, cur) => {
      const tech = cur.node.frontmatter.tech;
      tech.forEach(item => {
        if (!acc.includes(item)) {
          acc.push(item);
        }
      });

      return acc;
    },
    ['All'],
  );

  const projectInner = node => {
    const { frontmatter, html } = node;
    const { github, external, title, tech } = frontmatter;

    return (
      <div className="project-inner">
        <header>
          <div className="project-top">
            <div>{/* <Icon name="Folder" /> */}</div>
            <div className="project-links">
              {github && (
                <a href={github} aria-label="GitHub Link" target="_blank" rel="noreferrer">
                  <Icon name="GitHub" />
                </a>
              )}
              {external && (
                <a
                  href={external}
                  aria-label="External Link"
                  className="external"
                  target="_blank"
                  rel="noreferrer">
                  <Icon name="External" />
                </a>
              )}
            </div>
          </div>

          <h3 className="project-title">
            <a href={external} target="_blank" rel="noreferrer">
              {title}
            </a>
          </h3>

          <div className="project-description" dangerouslySetInnerHTML={{ __html: html }} />
        </header>

        <footer>
          {tech && (
            <ul className="project-tech-list">
              {tech.map((tech, i) => (
                <li key={i}>{tech}</li>
              ))}
            </ul>
          )}
        </footer>
      </div>
    );
  };

  return (
    <StyledProjectsSection>
      <h2 ref={revealTitle}>Project Archive</h2>
      <Link className="inline-link archive-link" to="/archive" ref={revealArchiveLink}>
        View All Project
      </Link>

      <StyledTabList role="tablist" aria-label="Project tabs">
        {techCategories &&
          techCategories.map((catItem, i) => (
            <StyledTab
              key={i}
              title={catItem}
              isActive={activeTab === catItem}
              onClick={() => {
                if (!(catItem === 'All')) {
                  filterResult(catItem);
                } else {
                  setActiveTab(catItem);
                  setNodeData(projectsToShow);
                }
              }}
              // ref={el => (tabs.current[i] = el)}
              id={`tab-${catItem}`}
              role="tab"
              tabIndex={activeTab === catItem ? '0' : '-1'}
              aria-selected={activeTab === catItem ? true : false}
              aria-controls={`panel-${catItem}`}>
              <span>{catItem}</span>
            </StyledTab>
          ))}
      </StyledTabList>
      <ul className="projects-grid">
        {prefersReducedMotion ? (
          <>
            {nodeData &&
              nodeData.map(({ node }, i) => (
                <StyledProject key={i}>{projectInner(node)}</StyledProject>
              ))}
          </>
        ) : (
          <TransitionGroup component={null}>
            {nodeData &&
              nodeData.map(({ node }, i) => (
                <CSSTransition
                  key={i}
                  in={node.frontmatter.tech.includes(activeTab)}
                  classNames="fadeup"
                  timeout={i >= GRID_LIMIT ? (i - GRID_LIMIT) * 300 : 300}
                  exit={false}>
                  <StyledProject
                    key={i}
                    ref={el => (revealProjects.current[i] = el)}
                    id={`panel-${i}`}
                    role="tabpanel"
                    // tabIndex={activeTabId === i ? '0' : '-1'}
                    aria-labelledby={`tab-${activeTab}`}
                    style={{
                      transitionDelay: `${i >= GRID_LIMIT ? (i - GRID_LIMIT) * 100 : 0}ms`,
                    }}>
                    {projectInner(node)}
                  </StyledProject>
                </CSSTransition>
              ))}
          </TransitionGroup>
        )}
      </ul>

      {activeTab === 'All' && (
        <button className="more-button" onClick={onClickShowMore}>
          Show {showMore ? 'Less' : 'More'}
        </button>
      )}
    </StyledProjectsSection>
  );
};

export default Projects;
