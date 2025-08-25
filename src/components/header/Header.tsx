import "./Header.css"
import React from "react"

export default function Header() {
  console.log("Hier steht: hi")
  return (
    <>
      <section id="headerSection">
        <nav>
          <div>JS.</div>

          <div>
            <a href="#">projects</a>
            <a href="#">skills</a>
            <a href="#">contact</a>
          </div>
        </nav>
      </section>
    </>
  )
}
