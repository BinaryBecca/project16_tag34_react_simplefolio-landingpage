import React from "react"
import Header from "../../components/header/Header"
import Introduction from "../../components/introduction/Introduction"
import Project from "../../components/projects/Project"
import Skills from "../../components/skills/Skills"
import Contact from "../../components/contact/Contact"
import "./Home.css"

export default function Home() {
  return (
    <>
      <header>
        <Header />
      </header>

      <main>
        <Introduction />
        <Project />
        <Skills />
      </main>

      <footer>
        <Contact />
      </footer>
    </>
  )
}
