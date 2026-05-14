"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ImageSlideshow from "@/components/ImageSlideshow";
import ColumnSVG from "@/components/ColumnSVG";

const references = [
  { id: 1, author: "Lefebvre, H.", year: "1991", title: "The Production of Space", publisher: "Blackwell, Oxford." },
  { id: 2, author: "Bachelard, G.", year: "1958", title: "The Poetics of Space", publisher: "Beacon Press, Boston." },
  { id: 3, author: "Goffman, E.", year: "1959", title: "The Presentation of Self in Everyday Life", publisher: "Anchor Books, New York." },
  { id: 4, author: "Oldenburg, R.", year: "1989", title: "The Great Good Place", publisher: "Paragon House, New York." },
];

function RevealBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-sans)",
      fontSize: "0.7rem",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--terracotta)",
      marginBottom: "0.75rem",
    }}>{children}</p>
  );
}

function BodyText({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-serif)",
      fontSize: "1.15rem",
      fontWeight: 300,
      lineHeight: 1.9,
      color: "var(--ink)",
      marginBottom: "2rem",
    }}>{children}</p>
  );
}

export default function Intercultural() {
  return (
    <div style={{ backgroundColor: "var(--stone)", minHeight: "100vh", position: "relative" }}>

      {/* Left column */}
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: "130px",
        height: "100%",
        opacity: 0.35,
        pointerEvents: "none",
        zIndex: 0,
      }}>
        <ColumnSVG flip={false} />
      </div>

      {/* Right column */}
      <div style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: "130px",
        height: "100%",
        opacity: 0.35,
        pointerEvents: "none",
        zIndex: 0,
      }}>
        <ColumnSVG flip={true} />
      </div>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #d6d0c4", padding: "5rem 2.5rem 3rem", maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <RevealBlock>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "1.25rem" }}>
            Section 01 — Intercultural Encounter
          </p>
        </RevealBlock>
        <RevealBlock delay={0.1}>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 300, lineHeight: 1.1, marginBottom: "2rem" }}>
            The Outside<br /><em>Looking In</em>
          </h1>
        </RevealBlock>
        <RevealBlock delay={0.2}>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "var(--muted)", fontWeight: 300, letterSpacing: "0.04em", marginBottom: "2rem" }}>
            On architecture, identity, and what it means to live between two built worlds.
          </p>
        </RevealBlock>
        <RevealBlock delay={0.3}>
          <div style={{ borderLeft: "2px solid var(--terracotta)", paddingLeft: "1.5rem" }}>
            <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", fontStyle: "italic", fontWeight: 300, lineHeight: 1.7, color: "var(--ink)", marginBottom: "0.5rem" }}>
              "Whatever good things we build end up building us."
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--terracotta)" }}>
              — Jim Rohn
            </p>
          </div>
        </RevealBlock>
      </div>

      {/* Body */}
      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "4rem 2.5rem 6rem" }}>

        {/* Opening */}
        <RevealBlock>
          <BodyText>
            Having split my life precisely in half between two homes is something that is always hard to explain to people and to myself. Being able to exercise my identity as a Greek, stereotypes and all, within a society that has evolved into a world tapestry is a privilege I have grown to appreciate the more time I have spent in my second home here in the UK. But at the same time I can't help but always feel that because of that I am positioning myself on the outside looking in.
          </BodyText>
        </RevealBlock>

        <RevealBlock>
          <BodyText>
            From an early age I was an avid consumer of historical and geographical information, always more curious about the outside world than what was immediately presented to me in Greece. My interest for the foreign was especially triggered by the looks and sounds of other cultures — a people's physical appearance, language, cuisine, clothing, and art in its various forms. What was not so apparent at the time is that these characteristics were stored in my memory as collages of traits. An album. A convenient, culturally legible shorthand. And yet the one feature always present in the album, the one that always reliably distinguished one people from another, is the one that seldom gets examined as a personal communicative medium in its own right. Architecture. There is no Italy without Rome, no Rome without the Pantheon and the Spanish Steps. No China without the Forbidden City. One can practically see the Empire State Building behind the accent of a downtown New Yorker. Architecture is key in how we picture ourselves and others, yet it is often relegated to mere scenic dressing.
          </BodyText>
        </RevealBlock>

        {/* Arrival in England + Red Terraces slideshow */}
        <RevealBlock>
          <BodyText>
            My own arrival in England first forced me to examine this. I had expected to practically land on top of the Houses of Parliament, that every street would resemble Windsor Castle, that every sweet grandma would reside under a thatched roof beside a hole straight out of a Tolkien illustration. The cultural reality was something else entirely. I was not particularly perplexed by the different looking people, the weather, or beans for breakfast. What stopped me was the houses. Endless rows of them, like matchboxes carefully stacked against one another. A sea of red brick. Houses with no balconies but with gardens instead. No concrete and white paint slowly peeling from the heat, but dark grime creeping down lime-coloured brick walls.
          </BodyText>
        </RevealBlock>

        <RevealBlock>
          <ImageSlideshow
            alt="British red brick terraced housing"
            slides={[
              { src: "/images/RedTerraces.png", caption: "Red brick terraced housing — the defining vernacular of the British residential street. Uniform in rhythm, individual only in the garden gate." },
              { src: "/images/RedTerraces2.png", caption: "Row upon row of semi-detached and terraced homes: architecture as repetition, community defined by adjacency rather than shared space." },
            ]}
          />
        </RevealBlock>

        {/* Three registers */}
        <RevealBlock>
          <BodyText>
            Architecture operates as the reproducible cultural footprint of its people. It is its own language, with canons instead of grammar, form instead of verbs, material instead of vocabulary. The comparison between the architectural environments of my Greek and British homes reveals a difference that is not merely aesthetic but a fundamental asymmetry in what each culture has historically asked architecture to do, say and claim. I personally distinguish three unique registers that I have seen affecting people: vernacular building, the modest everyday expression of a people's instincts through material and form; canonical architecture, the culturally intentional construction of monuments, institutions and civic spaces that project meaning beyond function; and infrastructure, which communicates primarily through its presence or absence.
          </BodyText>
        </RevealBlock>

        {/* Polykatoikia section */}
        <RevealBlock>
          <SectionLabel>Vernacular</SectionLabel>
          <BodyText>
            The most immediate encounter with another culture's architectural character rarely announces itself grandly. It arrives on an ordinary street on an unremarkable Tuesday. The Greek polykatoikia (flat block) and the British semi-detached house share identical structural DNA — both are modest, mass-produced residential buildings for ordinary people — and yet they produce entirely different affective environments. Phenomenologists of space call it the lived experience of a building. Polykatoikies compress private life into vertical towers where the balcony is your only outdoor territory, redirecting daily life downward and outward. Lefebvre describes this as a spatial dialectic: the compression of private space generates vitality in public space.¹ The Greek street — its square, its kiosk, its coffee house — becomes the living room the apartment cannot afford to be. The British semi-detached, by contrast, offers the garden, the extendable rear, the individually painted door. Bachelard's Poetics of Space captures this precisely: the house becomes a psychological shelter, a space of inward investment and intimate self-creation.²
          </BodyText>
        </RevealBlock>

        <RevealBlock>
          <ImageSlideshow
            alt="Greek polykatoikia apartment blocks"
            slides={[
              { src: "/images/polykatoikia.png", caption: "The polykatoikia: Athens' defining residential form. Balconies replace gardens; the street replaces the living room." },
              { src: "/images/polykatoikia2.png", caption: "Vertical compression, outward life. The polykatoikia pushes its inhabitants downward into the city rather than inward into the home." },
            ]}
          />
        </RevealBlock>

        {/* Social behaviour */}
        <RevealBlock>
          <BodyText>
            I noticed this most clearly from the people around me. My Greek friends and members of the local Greek community here would see me and their first instinct was always immediate and spatial. They would say come outside, let's walk, let's sit somewhere and talk. They complained persistently that there was nothing to do where they lived, struggling to understand why the street offered such meagre invitation. My British friends operated on an entirely different logic. They were planners, organisers and architects of their own leisure. I have a particularly fond memory of an English friend of mine from back in Sixth Form who spent hours queuing for his Reading Festival ticket and spent days calculating precisely what time to leave his tent, what to wear, and which stage to reach in time for a specific artist. Meanwhile my Greek friend who came to visit me in England arrived with nothing booked beyond his flight. We went to London and simply walked in wherever looked interesting. Neither approach is superior, but the difference is total and I am convinced it is not purely down to personality. It is shared cultural values and social behaviour that is partly imbued and noticeable in architecture.
          </BodyText>
        </RevealBlock>

        {/* Goffman + subcultures */}
        <RevealBlock>
          <SectionLabel>Identity & Performance</SectionLabel>
          <BodyText>
            Architecture shapes how each culture presents itself socially. I found it genuinely difficult to understand why British people so often lead conversation with an immediate front: job titles, specific hobbies, curated identities rather than simply talking about their day or themselves in an unguarded way. No wonder small talk is dead. Goffman's dramaturgical framework in The Presentation of Self in Everyday Life gives some insight on this behaviour: when the architectural stage is uniform, as residential streets in England so often are, the performer must work harder to distinguish themselves.³ Clothing, subcultural affiliation and social performance become the primary sites of identity. It is no coincidence that Britain has produced such rich traditions and subcultures as the mods, punks, goths, the ravers — vivid acts of self-inscription against an architecturally monotonous backdrop. In Greece, individuality tends instead to be expressed territorially, through the shared character of a street or neighbourhood, declared collectively rather than performed individually.
          </BodyText>
        </RevealBlock>

        {/* Third place */}
        <RevealBlock>
          <SectionLabel>Third Places</SectionLabel>
          <BodyText>
            This difference determines the rhythm of social life. Ray Oldenburg's concept of the third place — spaces neither home nor work that anchor community life — applies to both the Greek coffee house and the British pub, but they function according to opposite logic.⁴ The Greek third place is diffuse and open, almost undemanding: it bleeds into the street and requires no occasion. The British third place is bounded, purposeful and occasion-oriented: you go to the pub at a specific time, for a specific reason. When your home is distinct from the others and the street offers little to spontaneously inhabit, you organise social life around destinations. Instead when your home compresses you into a vertical box above a living street, you simply go downstairs.
          </BodyText>
        </RevealBlock>

        {/* Closing */}
        <RevealBlock>
          <BodyText>
            Living between two architectural worlds has given me a new lens. I no longer experience buildings and streets as just a backdrop that can sometimes be appreciated, but as expressions of the people, inseparable from how they think, create and organise their lives. Visiting a new town or village in the UK now carries a different quality of attention for me. A market town's high street, an industrial city's Victorian civic buildings — each is a record of collective instinct and aspiration written in stone and brick. I think that is what genuine intercultural experience produces: a capacity to read them and appreciate them. To understand that the way a people builds is never arbitrary, and that in learning to see their architecture you are, in some quiet but significant way, learning to see them.
          </BodyText>
        </RevealBlock>

        {/* References */}
        <RevealBlock>
          <div style={{ borderTop: "1px solid #d6d0c4", marginTop: "3rem", paddingTop: "2.5rem" }}>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "1.5rem" }}>
              References
            </p>
            {references.map((r) => (
              <p key={r.id} style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", fontWeight: 300, lineHeight: 1.7, color: "var(--muted)", marginBottom: "0.75rem" }}>
                {r.id}. {r.author} ({r.year}) <em>{r.title}</em>. {r.publisher}
              </p>
            ))}
          </div>
        </RevealBlock>

      </div>
    </div>
  );
}