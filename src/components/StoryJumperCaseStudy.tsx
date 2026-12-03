import { useEffect } from "react";

const asset = (name: string) =>
  `${import.meta.env.BASE_URL}assets/storyjumper/${name}`;

export function StoryJumperCaseStudy() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const jumpToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <main className="case-study" id="top">
      <header className="case-study__header">
        <h1>
          StoryJumper Redesign
          <span>Case Study</span>
        </h1>
        <p className="case-study__credits">
          <span>Alena Emmanuelli</span>, Nate Vaughan, Maria Katopodis, Adam Massey
        </p>
        <a className="gradient-button case-study__return" href="#home">
          Return to Portfolio
        </a>
      </header>

      <div className="case-study__content">
        <section className="case-study__section">
          <h2>Summary</h2>
          <div className="case-study__copy">
            <p><strong>StoryJumper Redesign: At a Glance</strong></p>
            <p><strong>Project:</strong> A team redesign of StoryJumper's website and book creation experience (UI/UX class project, team of 4)</p>
            <p><strong>Tools:</strong> Figma, VS Code, GitHub, GitHub Copilot</p>
            <p><strong>The problem</strong><br />A heuristic evaluation of the live site found issues that hurt new users: inconsistent, cluttered visual design, an interrupted signup flow, weak form validation, and forced onboarding popups.</p>
            <p><strong>Process</strong></p>
            <ol>
              <li><strong>Paper wireframes and Round 1 testing (5 peers):</strong> Search was the biggest pain point, with duplicate search paths and hard-to-find create and author links.</li>
              <li><strong>Figma prototype and Round 2 testing (3 participants):</strong> Fixed search by merging it into the Library page. Testing then showed the dark mode toggle and book creation were hard to find, leading to a Settings tab, back navigation, and combined Parents/Teachers pages.</li>
              <li><strong>Implementation:</strong> Built in VS Code over several weeks with AI coding assistance, using weekly peer demos to iterate. Features included responsive layout, search, dark mode, accessibility, loading states, and animations.</li>
              <li><strong>Major rework:</strong> Late TA feedback led us to rebuild the visual design (colors and page layouts) while keeping the user-tested navigation.</li>
            </ol>
            <p><strong>Result</strong><br />A responsive, accessible redesign with consolidated search, dark mode, and a modernized visual design, backed by two rounds of user testing and weekly peer feedback.</p>
            <p><strong>Skills shown:</strong> Heuristic evaluation, usability testing, wireframing and prototyping, iterative design, responding to critical feedback, and AI-assisted development.</p>
          </div>
        </section>

        <section className="case-study__section">
          <h2>The Problem</h2>
          <div className="case-study__copy">
            <p>StoryJumper helps students, parents, and teachers publish their own children's books, but a heuristic evaluation of the live site found usability issues that get in the way of new users, especially during signup.</p>
            <p><strong>Key issues found</strong></p>
            <ul>
              <li><strong>Inconsistent, cluttered design:</strong> Off-center signup options, styling that varies between pages, and a homepage that requires heavy scrolling for little information.</li>
              <li><strong>Interrupted signup:</strong> A mid-form popup asks if the user is a student joining a class, blocking the page. Students who answer "yes" must get a link from their teacher and restart, instead of entering a class code afterward.</li>
              <li><strong>Weak form validation:</strong> Shipping forms only flag empty fields, accepting a one-letter city or a number in a first name.</li>
              <li><strong>Little guidance after errors:</strong> An emptied cart shows only "Nothing found in your cart" and a single link, with no clear way to add items.</li>
              <li><strong>Forced onboarding:</strong> After teacher signup, a "Create Practice Book" popup has no visible way to close it.</li>
            </ul>
          </div>
          <div className="case-study__problem-images">
            <img src={asset("68f50.png")} alt="StoryJumper signup and navigation issue" />
            <img src={asset("7a3a1.png")} alt="StoryJumper original homepage" />
            <img src={asset("21fad.png")} alt="StoryJumper original search experience" />
          </div>
        </section>

        <section className="case-study__section case-study__process">
          <h2>The Process</h2>

          <div className="case-study__phase">
            <div className="case-study__phase-heading case-study__phase-heading--one"><h3>Phase 1</h3><span /></div>
            <h4>Ideation, Sketching, and Paper Wireframing</h4>
            <p>Starting from the problems found in the heuristic evaluation, our team met to sketch ideas for a simpler, clearer version of the site. Each of us drew our own paper wireframes for key pages (home, search, signup), then we compared them and combined the strongest ideas. We focused on cutting clutter, reducing scrolling, and making search easier to find.</p>
            <div className="case-study__wireframes">
              <img src={asset("af196.png")} alt="Paper wireframe 1" />
              <img src={asset("72853.png")} alt="Paper wireframe 2" />
              <img src={asset("22b97.png")} alt="Paper wireframe 3" />
              <img src={asset("e536a.png")} alt="Paper wireframe 4" />
              <img src={asset("05f38.png")} alt="Paper wireframe 5" />
            </div>

            <h4>User Testing Round 1</h4>
            <div className="case-study__copy">
              <p>Each team member ran a moderated think-aloud test with one peer (5 participants) using our paper wireframes. Tasks: find the book "Tied Together," locate where to create a book, and find the author gallery.</p>
              <p><strong>Results</strong></p>
              <ul><li>Everyone completed their tasks, understood the site's purpose, and found the layout simple and clearly labeled. "Get Started" stood out as an obvious entry point.</li></ul>
              <p><strong>Key issues</strong></p>
              <ul>
                <li><strong>Search:</strong> Two competing search options (nav bar and separate page) caused hesitation, one participant missed search entirely, and another thought they needed an account to use it.</li>
                <li><strong>Book creation:</strong> The "Create a Book" button was easy to miss, and participants wanted a tutorial or video beforehand.</li>
                <li><strong>Author gallery:</strong> Header links weren't recognized as clickable, and one participant wanted to search authors by name.</li>
              </ul>
              <p><strong>Design changes</strong></p>
              <ul><li>Merge search into a single path: a "Books" tab leading to a dedicated search page with filters.</li><li>Add a short book creation tutorial.</li><li>Add author search by name.</li></ul>
            </div>
          </div>

          <div className="case-study__phase">
            <div className="case-study__phase-heading case-study__phase-heading--two"><h3>Phase 2</h3><span /></div>
            <h4>Low Fidelity Wireframing &amp; Interactive Prototyping</h4>
            <div className="case-study__copy">
              <p>Using the Round 1 findings, our team rebuilt the paper wireframes as a low-fidelity interactive prototype in Figma, with both desktop and mobile versions. The goal was to fix the navigation problems participants ran into while keeping the layout simple.</p>
              <p><strong>Key changes</strong></p>
              <ul>
                <li><strong>One search path:</strong> We removed the duplicate search and moved the search bar and filters (age, subject, category, collections, language, date range) directly into the Library page, so searching no longer takes multiple screens.</li>
                <li><strong>Author search:</strong> We added an author-name search bar to the Authors page, based on participant feedback.</li>
                <li><strong>Less scrolling:</strong> We reduced or removed the scrolling that confused users on the live site.</li>
                <li><strong>Footer:</strong> We added a small, uncluttered footer to the bottom of each page.</li>
                <li><strong>Mobile overhaul:</strong> The mobile layout wasn't covered in Round 1 testing, so we redesigned it to be more mobile-friendly while matching the desktop version.</li>
                <li><strong>Dark mode:</strong> We included a dark mode variant of the home page.</li>
              </ul>
            </div>
            <div className="case-study__lofi-images">
              <img src={asset("853c4.png")} alt="Low fidelity desktop prototype" />
              <img src={asset("cc939.png")} alt="Low fidelity book page" />
              <img src={asset("b925b.png")} alt="Low fidelity mobile prototype" />
              <img src={asset("cc1d6.png")} alt="Low fidelity mobile screen" />
            </div>

            <h4>User Testing Round 2</h4>
            <div className="case-study__copy">
              <p>We tested our mid-fidelity prototype with 3 participants (ages 23, early 60s, and 23) who had little or no experience with book-creation tools. Each thought aloud while completing four tasks: switching to Dark Mode, creating a book, viewing an author's details, and searching for "Tied Together."</p>
              <p><strong>Results</strong></p>
              <ul><li>Search and author details were easy, with every participant finishing in under 22 seconds. Participants liked the clear layout and call-to-action buttons.</li><li>Dark Mode and book creation were hardest, with one of three participants failing each.</li></ul>
              <p><strong>Key issues</strong></p>
              <ul>
                <li><strong>Dark Mode toggle:</strong> It was on the Account page, but participants expected Settings. One made 11 wrong clicks and gave up.</li>
                <li><strong>Book creation:</strong> One participant missed the "Create Book" button, and another got stuck after choosing a template.</li>
                <li><strong>Navigation and clarity:</strong> Participants didn't realize the logo returns home, had no way back from an author's page, and found the Parents and Teachers pages redundant.</li>
              </ul>
              <p><strong>Design changes</strong></p>
              <ul><li>Replace the Account tab with a Settings tab containing the theme toggle.</li><li>Add a Home button and a back button on author pages.</li><li>Make the Create Book button more prominent.</li><li>Combine the Parents and Teachers pages.</li></ul>
            </div>
          </div>

          <div className="case-study__phase">
            <div className="case-study__phase-heading case-study__phase-heading--three"><h3>Phase 3</h3><span /></div>
            <h4>Implementation</h4>
            <div className="case-study__copy">
              <p>Over several weeks, our team built the redesign in VS Code, using GitHub for version control. We used AI coding assistance (GitHub Copilot) in VS Code to write the majority of the code, while our team directed the work, made the design decisions, and reviewed the results.</p>
              <p><strong>Weekly peer demos</strong></p>
              <ul><li>Once a week for 5 weeks, we demoed the current state of the site to our peers.</li><li>We used their feedback to prioritize and refine each following iteration.</li></ul>
              <p><strong>Features built incrementally</strong></p>
              <ul><li>Responsive layout and navigation</li><li>Search features</li><li>Loading states</li><li>Animations</li><li>Forms with instant feedback</li><li>Accessibility</li><li>Dark mode</li></ul>
            </div>
            <div className="case-study__final-images">
              <img src={asset("5fbc0.png")} alt="Implemented redesigned screen" />
              <img src={asset("a550c.png")} alt="Implemented mobile screen" />
              <img src={asset("19b44.png")} alt="Implemented final screen" />
            </div>

            <h4>Feedback and Overhaul</h4>
            <div className="case-study__copy">
              <p>Late in the implementation phase, our TA reviewed the site and recommended a significant visual overhaul. Their feedback covered our color palette, the layout of each page, and how to align with industry standards for visual design.</p>
              <p>Rather than patch around the feedback, we chose to act on all of it. We kept the navigation structure that our two rounds of user testing had validated, and rebuilt the visual layer on top of it: colors were redone, and most page layouts were rearranged or rebuilt from scratch.</p>
              <p><strong>What this demonstrated</strong></p>
              <ul>
                <li><strong>Responding to critical feedback:</strong> We treated the critique as a chance to raise the quality of the product rather than a setback.</li>
                <li><strong>Adapting under time pressure:</strong> We reprioritized quickly and reworked nearly the entire site on a short timeline.</li>
                <li><strong>Knowing what to preserve:</strong> Because navigation was backed by user testing, we kept it intact and focused changes on visual design, which is where the feedback pointed.</li>
                <li><strong>Learning industry standards:</strong> The rework gave us hands-on practice applying professional visual design conventions.</li>
              </ul>
            </div>
            <div className="case-study__final-images case-study__overhaul-images">
              <img src={asset("8932b.png")} alt="Overhauled StoryJumper screen" />
              <img src={asset("0d29b.png")} alt="Overhauled StoryJumper screen" />
              <img src={asset("b7f3e.png")} alt="Overhauled StoryJumper screen" />
            </div>
          </div>
        </section>

        <section className="case-study__final">
          <h2>Final Product</h2>
          <h3>
            <a href="https://storyjumper.netlify.app/" target="_blank" rel="noopener noreferrer">
              Our Redesign
            </a>
          </h3>
          <h3>
            <a href="https://www.storyjumper.com/" target="_blank" rel="noopener noreferrer">
              Original Website
            </a>
          </h3>
        </section>
      </div>

      <footer className="case-study__footer">
        <p>© Alena Emmanuelli. All rights Reserved</p>
      </footer>
      <button className="case-study__totop" type="button" onClick={jumpToTop} aria-label="Jump to top">
        <img src={asset("65193.svg")} alt="" />
      </button>
    </main>
  );
}
