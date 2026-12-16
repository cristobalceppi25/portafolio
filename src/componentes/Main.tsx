import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import {
  LogoReact,
  LogoTypeScript,
  LogoHtml,
  LogoCSS,
  LogoZod,
  LogoReactRouter,
  LogoReactHookForm,
  LogoGit,
  LogoGitHub,
  LogoWordpress,
  LogoEspañol,
  LogoIngles,
  LogoCertificado,
  LogoJavaScript,
  LogoLinkedIn,
  LogoEmail,
  LogoDescarga,
  CircleButton,
  ArrowRight,
  ArrowLeft,
  LogoPostman,
  LogoSQL,
  LogoPlaywright,
  LogoZoom,
  XIcon,
  LogoJira,
  LogoXrayJira
} from "./Icons"
export function Main() {

  const certificateRef = useRef<HTMLDialogElement>(null)
  const APIQARef = useRef<HTMLDialogElement>(null)
  const QARef = useRef<HTMLDialogElement>(null)
  const [certificate, setCertificate] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [indexAPIQA, setIndexAPIQA] = useState(0)
  const [indexQA, setIndexQA] = useState(0)


  const openISTQB = () => {
    setCertificate({
      src: "img/certificado_ISTQB.webp",
      alt: "Certificado ISTQB Certified Tester Foundation Level (CTFL)"
    });

    certificateRef.current?.showModal();
  }

  const openEnglish = () => {
    setCertificate({
      src: "img/certificado_inglés.webp",
      alt: "Certificado de inglés que acredita el nivel C2"
    });

    certificateRef.current?.showModal()
  }

  const closeModalCertificate = () => {
    certificateRef.current?.close();
  }

  const closeModalProyectoQA = () => {
    APIQARef.current?.close();
  }
  const closeModalProyectoAPI = () => {
    QARef.current?.close();
  }

  const opencarruselImagenesProyectoAPI = () => {
    APIQARef.current?.showModal();
  }

  const opencarruselImagenesProyectoQA = () => {
    QARef.current?.showModal();
  }



  const carruselProyectoAPIQA = [
    {
      src: "img/pruebas_manuales_API.webp",
      alt: "Ejecución de 49 pruebas manuales pasadas y 1 fallida en XRay Jira.",
      zoom: "40vh"
    },
    {
      src: "img/Reporte_postman.webp",
      alt: "Reporte de ejecución de pruebas de API mediante Postman.",
      zoom: "55vh"
    },
    {
      src: "img/reporte_playwright_api.webp",
      alt: "Reporte de ejecución de las 51 pruebas automatizadas de API con Playwright.",
      zoom: "50vh"
    }
  ];

  const carruselProyectoQA = [
    {
      src: "img/Reporte_Playwright.webp",
      alt: "Reporte de ejecución de las 58 pruebas E2E de Playwright para el proyecto Automatización E2E en Automation Labs.",
      zoom: "40vh"
    },
    {
      src: "img/Código.webp",
      alt: "Código de las pruebas automatizadas con Playwright para el proyecto Automatización E2E en Automation Labs.",
      zoom: "55vh"
    },
    {
      src: "img/Pruebas_manuales.webp",
      alt: "Documentación de casos de prueba manuales del proyecto Automatización E2E en Automation Labs.",
      zoom: "50vh"
    }
  ];

  const addIndexAPIQA = () => {
    setIndexAPIQA(indexAPIQA + 1)
  }

  const restAPIQA = () => {
    setIndexAPIQA(indexAPIQA - 1)
  }


  const addIndexQA = () => {
    setIndexQA(indexQA + 1)
  }

  const restIndexQA = () => {
    setIndexQA(indexQA - 1)
  }


  return (
    <main>
      <section className='aboutMe' id="aboutMe">
        <div className="aboutMeComplete">
          <div className='aboutMeLeft'>
            <div>
              <p className="aboutMeProfession">QA & Testing | Automatización con Playwright · TypeScript · Postman</p>
              <h1 className="aboutMeName">Cristóbal Ceppi</h1>
            </div>
            <p className="aboutMeDescription">Soy profesional con formación en programación y experiencia en desarrollo web. Actualmente estoy enfocado en QA y Testing,
              desarrollando proyectos de pruebas funcionales y automatización con Playwright, TypeScript y Postman.</p>
            <div className="aboutMeLocation">
              Santiago, Chile - Disponible remoto, presencial e híbrido
            </div>
            <div className="aboutMeLinks">
              <a className="contactMe" href="#contact">
                <LogoEmail width="1.5rem" height="1.5rem" />
                Hablemos
              </a>
              <a href="upload/CV_Cristóbal_Ceppi.pdf" className="downloadCV" rel="noopener" target="_blank">
                <LogoDescarga width="1.5rem" height="1.5rem" />
                Descargar CV
              </a>
            </div>
          </div>
          <div className="aboutMeRight">
            <picture>
              <img src="img/cristobalCeppi.webp" alt="Imagen de Cristóbal Ceppi" width="508" height="662" fetchPriority="high" />
            </picture>
          </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div>
          <h2 className="sectionTitle">Proyectos</h2>
        </div>
        <div className="projectsWrapper">
          <div className="individualProject">
            <article>
              <h3 className="projectName">Automatización E2E – Automation Labs</h3>
              <div className="projectImageContainer">
                <button aria-label="Imagen anterior"
                  className={indexQA === 0 ? "carruselButtonDisabled" : "carruselButton"}
                  onClick={restIndexQA}>
                  <ArrowLeft />
                </button>
                <button
                  aria-label="Ampliar imagen"
                  className="buttonImage"
                  onClick={opencarruselImagenesProyectoQA}
                >
                  <img
                    src={carruselProyectoQA[indexQA].src}
                    alt={carruselProyectoQA[indexQA].alt}
                    className="projectImage"
                    loading="lazy"
                  />
                  <span className="zoomChip" aria-hidden="true">
                    <LogoZoom />
                    Ampliar
                  </span>
                </button>
                <button aria-label="Imagen siguiente"
                  className={indexQA === carruselProyectoQA.length - 1 ? "carruselButtonDisabled" : "carruselButton"}
                  onClick={addIndexQA}>
                  <ArrowRight />
                </button>
              </div>
              <div className="carruselButtons">
                {
                  carruselProyectoQA.map((_, imageIndex) => (
                    <button key={imageIndex}
                      aria-label={`Ver imagen ${imageIndex + 1} de ${carruselProyectoQA.length}`}
                      aria-current={imageIndex === indexQA ? "true" : undefined}
                      onClick={() => setIndexQA(imageIndex)}
                      className={imageIndex === indexQA ? "active" : "notActive"}>
                      <CircleButton />
                    </button>
                  ))
                }
              </div>
              <p className="projectDescription">Proyecto de QA enfocado en el diseño, ejecución y automatización de pruebas funcionales sobre una aplicación ecommerce,
                utilizando Playwright y TypeScript.</p>
              <div className="features">
                <h4 className="projectFeature">Alcance del proyecto</h4>
                <ul className="featuresList">
                  <li>Diseño y documentación de 61 casos de prueba manuales, incluyendo escenarios positivos y negativos.</li>
                  <li>Automatización de 58 pruebas E2E con Playwright y TypeScript.</li>
                  <li>Cobertura de los flujos de registro, autenticación, filtros de productos, carrito de compras y checkout.</li>
                  <li>Identificación y documentación de defectos durante la ejecución de las pruebas.</li>
                  <li>Conservación de evidencias mediante capturas de pantalla, reportes de Playwright y trazas.</li>
                  <li>Gestión de casos de prueba, Test Sets, Test Plans y ejecuciones mediante Jira y Xray, incluyendo el seguimiento de defectos.</li>
                </ul>
              </div>
              <div className="projectSkills">
                <div>
                  <h4 className="projectFeature">Tecnologías utilizadas</h4>
                </div>
                <div className="skillsList">
                  <div>
                    <LogoPlaywright width={"3rem"} height={"3rem"} />
                    <p className="projectIndividualSkills">Playwright</p>
                  </div>
                  <div>
                    <LogoTypeScript width={"3rem"} height={"3rem"} />
                    <p className="projectIndividualSkills">TypeScript</p>
                  </div>
                </div>
              </div>
              <div className="projectSkills">
                <div>
                  <h4 className="projectFeature">Gestión de pruebas</h4>
                </div>
                <div className="skillsList">
                  <div>
                    <LogoJira width={"3rem"} height={"3rem"} />
                    <p className="projectIndividualSkills">Jira</p>
                  </div>
                  <div>
                    <LogoXrayJira width={"3rem"} height={"3rem"} />
                    <p className="projectIndividualSkills">Xray Jira</p>
                  </div>
                </div>
              </div>
              <div className="projectsLinks">
                <a href="https://github.com/cristobalceppi25/proyectoAutomationLabs" rel="noopener" target="_blank">GitHub</a>
              </div>
            </article>
          </div>
          <div className="individualProject">
            <article>
              <h3 className="projectName">Automation Labs – API Testing</h3>
              <div className="projectImageContainer">
                <button aria-label="Imagen anterior" className={indexAPIQA === 0 ? "carruselButtonDisabled" : "carruselButton"} onClick={restAPIQA}>
                  <ArrowLeft />
                </button>
                <button
                  aria-label="Ampliar imagen"
                  className="buttonImage"
                  onClick={opencarruselImagenesProyectoAPI}
                >
                  <img
                    src={carruselProyectoAPIQA[indexAPIQA].src}
                    alt={carruselProyectoAPIQA[indexAPIQA].alt}
                    className="projectImage"
                    loading="lazy"
                  />
                  <span className="zoomChip" aria-hidden="true">
                    <LogoZoom />
                    Ampliar
                  </span>
                </button>
                <button aria-label="Imagen siguiente" className={indexAPIQA === carruselProyectoAPIQA.length - 1 ? "carruselButtonDisabled" : "carruselButton"} onClick={addIndexAPIQA}>
                  <ArrowRight />
                </button>
              </div>
              <div className="carruselButtons">
                {
                  carruselProyectoAPIQA.map((_, imageIndex) => (
                    <button key={imageIndex}
                      aria-label={`Ver imagen ${imageIndex + 1} de ${carruselProyectoAPIQA.length}`}
                      aria-current={imageIndex === indexQA ? "true" : undefined}
                      onClick={() => setIndexAPIQA(imageIndex)}
                      className={imageIndex === indexAPIQA ? "active" : "notActive"}>
                      <CircleButton />
                    </button>
                  ))
                }
              </div>
              <p className="projectDescription">Proyecto de QA enfocado en la exploración, documentación y testing de APIs REST de una aplicación ecommerce,
                utilizando Postman, Playwright y TypeScript.</p>
              <div className="features">
                <h4 className="projectFeature">Alcance del proyecto</h4>
                <ul className="featuresList">
                  <li>Exploración y documentación de endpoints REST de los módulos de autenticación (Auth), usuarios (Users) y productos (Products).</li>
                  <li>Diseño y documentación de 51 casos de prueba funcionales, incluyendo escenarios positivos y negativos.</li>
                  <li>Implementación y ejecución de los casos de prueba mediante Postman y Playwright.</li>
                  <li>Validación de códigos de estado HTTP, estructuras JSON, propiedades, tipos de datos, validaciones de entrada y manejo de errores.</li>
                  <li>Automatización de pruebas de autenticación y gestión de tokens con Playwright y TypeScript.</li>
                  <li>Gestión del proyecto y seguimiento de defectos en Jira, utilizando Xray para documentar casos de prueba y registrar ejecuciones y resultados.</li>
                  <li>Conservación de evidencias de ejecución mediante capturas de pantalla y reportes de Postman y Playwright.</li>
                </ul>
              </div>
              <div className="features">
                <h4 className="projectFeature">En desarrollo:</h4>
                <ul className="todoList">
                  <li>Integración de ejecución continua mediante GitHub Actions.</li>
                </ul>
              </div>
              <div className="projectSkills">
                <div>
                  <h4 className="projectFeature">Tecnologías utilizadas</h4>
                </div>
                <div className="skillsList">
                  <div>
                    <LogoPostman width={"3rem"} height={"3rem"} />
                    <p className="projectIndividualSkills">Postman</p>
                  </div>
                  <div>
                    <LogoPlaywright width={"3rem"} height={"3rem"} />
                    <p className="projectIndividualSkills">Playwright</p>
                  </div>
                  <div>
                    <LogoTypeScript width={"3rem"} height={"3rem"} />
                    <p className="projectIndividualSkills">TypeScript</p>
                  </div>
                </div>
              </div>
              <div className="projectSkills">
                <div>
                  <h4 className="projectFeature">Gestión de pruebas</h4>
                </div>
                <div className="skillsList">
                  <div>
                    <LogoJira width={"3rem"} height={"3rem"} />
                    <p className="projectIndividualSkills">Jira</p>
                  </div>
                  <div>
                    <LogoXrayJira width={"3rem"} height={"3rem"} />
                    <p className="projectIndividualSkills">Xray Jira</p>
                  </div>
                </div>
              </div>
              <div className="projectsLinks">
                <a href="https://github.com/cristobalceppi25/apiTestingAutomationLabs" rel="noopener" target="_blank">GitHub</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="experience" id="experience">
        <h2 className="sectionTitle">Experiencia laboral</h2>
        <div className="wrapExperience">
          <article className="individualExperience">
            <aside>
              <p className="experienceDate">Nov 2023 - Abr 2024</p>
              <p className="experienceLocation">Santiago, Chile</p>
            </aside>
            <div>
              <div>
                <h3 className="experienceCompany">Adwise SpA</h3>
              </div>
              <div>
                <h4 className="experiencePosition">Soporte a cliente ecommerce</h4>
              </div>
              <div>
                <ul className="experienceDescription">
                  <li>Desarrollo y mantenimiento de funcionalidades para plataformas ecommerce basadas en Magento (PHP), trabajando mediante un sistema de tickets.</li>
                  <li>Optimización de interfaz y maquetación responsive, mejorando la experiencia de usuario (UX) según los requerimientos del cliente.</li>
                  <li>Gestión y actualización de contenidos en sitios WordPress, asegurando la consistencia visual e integridad del sitio.</li>
                </ul>
              </div>
              <div className="experienceSkills">
                <span className="experienceSkillsTitle">WordPress</span>
                <span className="experienceSkillsTitle">Magento</span>
                <span className="experienceSkillsTitle">PHP</span>
                <span className="experienceSkillsTitle">HTML</span>
                <span className="experienceSkillsTitle">CSS</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="skills" id="skills">
        <div>
          <h2 className="sectionTitle">Habilidades</h2>
        </div>
        <div className="skillsWrapper">
          <div className="individualSkill">
            <div>
              <h3 className="individualSkillTitle">Testing</h3>
            </div>
            <div className="skillsList">
              <div className="individualLanguages">
                <LogoPlaywright width={"3rem"} height={"3rem"} />
                <p>Playwright</p>
              </div>
              <div className="individualLanguages">
                <LogoPostman width={"3rem"} height={"3rem"} />
                <p>Postman</p>
              </div>
            </div>
          </div>

          <div>
            <div className="individualSkill">
              <div >
                <h3 className="individualSkillTitle">Certificados</h3>
              </div>
              <div className="skillsList">
                <div className="certificate">
                  <LogoCertificado width={"3rem"} height={"3rem"} />
                  <button
                    type="button"
                    className="certificateLink"
                    onClick={openISTQB}>ISTQB® Certified Tester Foundation Level (CTFL)
                  </button>
                </div>
              </div>
            </div>
          </div>



          <div>
            <div className="individualSkill">
              <div >
                <h3 className="individualSkillTitle">Base de datos</h3>
              </div>
              <div className="individualLanguages">
                <LogoSQL width={"3rem"} height={"3rem"} />
                <p>SQL</p>
              </div>
            </div>
          </div>

          <div className="individualSkill">
            <div>
              <h3 className="individualSkillTitle">Gestión de pruebas</h3>
            </div>
            <div className="skillsList">
              <div className="individualLanguages">
                <LogoJira width={"3rem"} height={"3rem"} />
                <p>Jira</p>
              </div>
              <div className="individualLanguages">
                <LogoXrayJira width={"3rem"} height={"3rem"} />
                <p>Xray Jira</p>
              </div>
            </div>
          </div>

          <div className="individualSkill">
            <div>
              <h3 className="individualSkillTitle">Front-End</h3>
            </div>
            <div className="skillsList">
              <div className="individualLanguages">
                <LogoHtml width={"3rem"} height={"3rem"} />
                <p>HTML</p>
              </div>
              <div className="individualLanguages">
                <LogoCSS width={"3rem"} height={"3rem"} />
                <p>CSS</p>
              </div>
              <div className="individualLanguages">
                <LogoReact width={"3rem"} height={"3rem"} />
                <p>React</p>
              </div>
              <div className="individualLanguages">
                <LogoJavaScript width={"3rem"} height={"3rem"} />
                <p>JavaScript</p>
              </div>
              <div className="individualLanguages">
                <LogoTypeScript width={"3rem"} height={"3rem"} />
                <p>TypeScript</p>
              </div>
            </div>
          </div>

          <div className="individualSkill">
            <div>
              <h3 className="individualSkillTitle">Librerías</h3>
            </div>
            <div className="skillsList">
              <div className="individualLanguages">
                <LogoReactRouter width={"3rem"} height={"3rem"} />
                <p>React Router</p>
              </div>
              <div className="individualLanguages">
                <LogoReactHookForm width={"3rem"} height={"3rem"} />
                <p>React Hook Form</p>
              </div>
              <div className="individualLanguages">
                <img src="/zustand-plain.svg" className="zustandImg" alt="Logo Zustand" />
                <p>Zustand</p>
              </div>
              <div className="individualLanguages">
                <LogoZod width={"3rem"} height={"3rem"} />
                <p>Zod</p>
              </div>
            </div>
          </div>

          <div>
            <div className="individualSkill">
              <div >
                <h3 className="individualSkillTitle">Herramientas</h3>
              </div>
              <div className="skillsList">
                <div className="individualLanguages">
                  <LogoGit width={"3rem"} height={"3rem"} />
                  <p>Git</p>
                </div>
                <div className="individualLanguages">
                  <LogoGitHub width={"3rem"} height={"3rem"} />
                  <p>GitHub</p>
                </div>
                <div className="individualLanguages">
                  <LogoWordpress width={"3rem"} height={"3rem"} />
                  <p>WordPress</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="individualSkill">
              <div>
                <h3 className="individualSkillTitle">Idiomas</h3>
              </div>
              <div className="skillsList">
                <div className="individualLanguages">
                  <LogoEspañol width={"3rem"} height={"3rem"} />
                  <p>Español nativo</p>
                </div>
                <div className="certificate">
                  <LogoIngles width={"3rem"} height={"3rem"} />
                  <button onClick={openEnglish} type="button" className="certificateLink">Inglés (C2)</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <dialog
        ref={certificateRef}
        className="dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) certificateRef.current?.close();
        }}
      >

        <div className="dialogContent">
          {certificate && (
            <img
              src={certificate.src}
              alt={certificate.alt}
              className="dialogImage"
              loading="lazy"
            />
          )}

          <button
            onClick={closeModalCertificate}
            className="dialogClose"
            aria-label="Cerrar"
          >
            <XIcon />
          </button>
        </div>
      </dialog>

      <dialog
        ref={APIQARef}
        className="dialogCarrusel"
        onClick={(e) => {
          if (e.target === e.currentTarget) APIQARef.current?.close();
        }}
      >
        <div className="dialogContentCarrusel">
          <img
            src={carruselProyectoAPIQA[indexAPIQA].src}
            alt={carruselProyectoAPIQA[indexAPIQA].alt}
            className="dialogImageCarrusel"
            style={{ "--zoomH": carruselProyectoQA[indexQA].zoom } as CSSProperties}
          />
          <button
            onClick={closeModalProyectoQA}
            className="dialogCloseCarrusel"
            aria-label="Cerrar"
          >
            <XIcon />
          </button>
        </div>

        <div className="dialogCarruselButtons">
          {
            carruselProyectoAPIQA.map((_, imageIndex) => (
              <button
                key={imageIndex}
                aria-label={`Ver imagen ${imageIndex + 1} de ${carruselProyectoAPIQA.length}`}
                aria-current={imageIndex === indexAPIQA ? "true" : undefined}
                onClick={() => setIndexAPIQA(imageIndex)}
                className={imageIndex === indexAPIQA ? "dialogActive" : "notActive"}>
                <CircleButton />
              </button>
            ))
          }
        </div>
      </dialog>

      <dialog
        ref={QARef}
        className="dialogCarrusel"
        onClick={(e) => {
          if (e.target === e.currentTarget) QARef.current?.close();
        }}
      >
        <div className="dialogContentCarrusel">
          <img
            src={carruselProyectoQA[indexQA].src}
            alt={carruselProyectoQA[indexQA].alt}
            className="dialogImageCarrusel"
            loading="lazy"
          />
          <button
            onClick={closeModalProyectoAPI}
            className="dialogCloseCarrusel"
            aria-label="Cerrar"
          >
            <XIcon />
          </button>
        </div>
        <div className="dialogCarruselButtons">
          {
            carruselProyectoQA.map((_, imageIndex) => (
              <button
                key={imageIndex}
                aria-label={`Ver imagen ${imageIndex + 1} de ${carruselProyectoQA.length}`}
                aria-current={imageIndex === indexQA ? "true" : undefined}
                onClick={() => setIndexQA(imageIndex)}
                className={imageIndex === indexQA ? "dialogActive" : "notActive"}>
                <CircleButton />
              </button>
            ))
          }
        </div>
      </dialog>

      <section className="contact" id="contact">
        <h2 className="sectionTitle">Conversemos</h2>
        <p className="contextText">Actualmente busco oportunidades en el área de QA y Testing, donde pueda aplicar mis conocimientos de programación y testing, aportar al equipo y continuar desarrollándome profesionalmente.
          Si crees que mi perfil puede aportar a tu equipo, estaré encantado de conversar.</p>
        <div className="contactWrapper">
          <a href="mailto:cristobalceppi@gmail.com" rel="noopener" target="_blank" aria-label="" >
            <LogoEmail width={"1.5rem"} height={"1.5rem"} />
            cristobalceppi@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/cristobalceppi/" target="_blank" rel="noopener noreferrer">
            <LogoLinkedIn width={"1.5rem"} height={"1.5rem"} />
            LinkedIn
          </a>
          <a href="https://github.com/cristobalceppi25" target="_blank" rel="noopener noreferrer">
            <LogoGitHub width={"1.5rem"} height={"1.5rem"} />
            GitHub
          </a>
        </div>
        <footer className="mainFooter">
          <section className="footerSection">
            <div>
              <p>Diseñado y construido por Cristóbal Ceppi</p>
            </div>
            <div>
              <div className="footerSocials">
                <div className="individualSocial">
                  <a href="mailto:cristobalceppi@gmail.com"
                    rel="noopener noreferrer"
                    aria-label="Enviar correo electrónico a Cristóbal Ceppi"
                  >
                    <LogoEmail width={"1.5rem"} height={"1.5rem"} />
                  </a>
                </div>
                <div className="individualSocial">
                  <a href="https://www.linkedin.com/in/cristobalceppi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visitar perfil de LinkedIn de Cristóbal Ceppi (abre en una nueva pestaña)"
                  >
                    <LogoLinkedIn width={"1.5rem"} height={"1.5rem"} />
                  </a>
                </div>
                <div className="individualSocial">
                  <a
                    href="https://github.com/cristobalceppi25"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visitar perfil de GitHub de Cristóbal Ceppi (abre en una nueva pestaña)"
                  >
                    <LogoGitHub width={"1.5rem"} height={"1.5rem"} />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </footer>
      </section >

    </main >
  )
}

