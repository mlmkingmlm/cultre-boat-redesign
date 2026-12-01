import React from 'react'
import Hero from "../components/Hero";
import Services from "../components/Services";
import Work from "../components/Work";
import About from "../components/About";
import Contact from "../components/Contact";

function Home() {
    return (
        <>
            <main>
                <Hero />
                <div className="marquee overflow-scroll" aria-label="Our creative philosophy">
                    <span>Good brands make a feeling.</span><b>✳</b>
                    <span>Culture moves us forward.</span><b>✳</b>
                    <span>Good brands make a feeling.</span>
                </div>
                <Services />
                <Work />
                <About />
                <Contact />
            </main>
        </>
    )
}

export default Home
