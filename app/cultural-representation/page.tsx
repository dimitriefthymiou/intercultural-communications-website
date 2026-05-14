"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ImageSlideshow from "@/components/ImageSlideshow";
import ColumnSVG from "@/components/ColumnSVG";

const references = [
  { id: 1, author: "Hobsbawm, E. and Ranger, T. (eds.)", year: "1983", title: "The Invention of Tradition", publisher: "Cambridge University Press, Cambridge." },
  { id: 2, author: "Barthes, R.", year: "1957", title: "Mythologies", publisher: "Éditions du Seuil, Paris." },
  { id: 3, author: "Arendt, H.", year: "1958", title: "The Human Condition", publisher: "University of Chicago Press, Chicago." },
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

function BodyText({ children, closing = false }: { children: React.ReactNode; closing?: boolean }) {
  return (
    <p style={{
      fontFamily: "var(--font-serif)",
      fontSize: closing ? "1.25rem" : "1.15rem",
      fontWeight: 300,
      lineHeight: 1.9,
      color: "var(--ink)",
      marginBottom: "2rem",
      fontStyle: closing ? "italic" : "normal",
    }}>{children}</p>
  );
}

export default function CulturalRepresentation() {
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
            Section 02 — Cultural Representation
          </p>
        </RevealBlock>
        <RevealBlock delay={0.1}>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 300, lineHeight: 1.1, marginBottom: "2rem" }}>
            What a Culture<br /><em>Decides to Be</em>
          </h1>
        </RevealBlock>
        <RevealBlock delay={0.2}>
          <div style={{ borderLeft: "2px solid var(--terracotta)", paddingLeft: "1.5rem" }}>
            <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", fontStyle: "italic", fontWeight: 300, lineHeight: 1.7, color: "var(--ink)", marginBottom: "0.5rem" }}>
              "When we build, let us think that we build forever."
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--terracotta)" }}>
              — John Ruskin
            </p>
          </div>
        </RevealBlock>
      </div>

      {/* Body */}
      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "4rem 2.5rem 6rem" }}>

        {/* Intro */}
        <RevealBlock>
          <BodyText>
            If vernacular architecture communicates what a culture instinctively is, canonical architecture communicates what a culture has decided it wants to be. Where the polykatoikia and the semi-detached reveal their cultures through accidents of climate, economy and habit, the parliament building, the stadium and the civic square are posed as more deliberate acts of self-presentation. It is almost like a society holding a mirror to itself and doing its makeup or combing its hair. Canonical architectures such as the Greco-Roman, Gothic and Byzantine are not simple expressions as much as they are statements. Having each been developed around the concept of empire surrounding the Roman sphere of influence, each one is making a claim about power and the relationship between a state and its subjects. From the monumental colonnades, to the expanses of the auditoriums and the spires of the cathedrals, these canons perform their purposes whilst subtly imploring their hosts to contemplate. Greek and British canonical architecture, even when the buildings serve identical civic functions, is remarkably different.
          </BodyText>
        </RevealBlock>

        <RevealBlock>
          <ImageSlideshow
            alt="Canonical architecture contrast"
            slides={[
              { src: "/images/canonsIllustration.png", caption: "Canonical architecture as cultural statement: from the Doric order to the Gothic spire, every stylistic choice encodes a claim about power, permanence, and belonging." },
            ]}
          />
        </RevealBlock>

        {/* Parliament */}
        <RevealBlock>
          <SectionLabel>Parliament</SectionLabel>
          <BodyText>
            If we take as an example both nations' parliament buildings: the Hellenic Vouli occupies a neoclassical building, almost modest, originally constructed in the 1830s as a royal palace for Greece's first modern monarch, Otto of Bavaria. It faces Syntagma Square with a restrained, symmetrical facade that makes no excessive claim and manages to balance a romantic simplicity with an austere undertone. The Palace of Westminster, by contrast, is maximally expressive. A collection of Gothic spires and ornate stonework with an ever-stretching riverside silhouette, engineered to be readable from a distance as an unmistakable image of institutional permanence and imperial wealth. One critical detail is that Westminster is largely a Victorian construction, rebuilt after a fire in 1834, yet its architects Barry and Pugin made a conscious and deliberate choice to lean stylistically toward the past — deploying Gothic Revival at the precise historical moment of Britain's greatest industrial and imperial confidence. Hobsbawm's concept of invented tradition is at its most visible here: Westminster does not simply house British democracy, it performs the myth of its empire-spanning control.¹ The myth Westminster recounts is that of a people's intentional cultural expansion, where the pragmatic necessity of a global empire's management must be housed within a palace reflecting its scale, opulence and efficiency. The Vouli myth, by contrast, is one of transformation — reminiscent of the ancient city states — from autocracy to democracy, encapsulating a historically accurate account of its government's existence whilst mirroring the original developments of its ancestors.
          </BodyText>
        </RevealBlock>

        <RevealBlock>
          <ImageSlideshow
            alt="Parliament buildings comparison"
            slides={[
              { src: "/images/Vouli.png", caption: "The Hellenic Vouli, Athens. Neoclassical restraint facing Syntagma Square — power framed by the people, not above them." },
              { src: "/images/Vouli2.png", caption: "The Vouli's symmetrical facade: a building that references antiquity without performing it, rooted in the ground rather than reaching for the sky." },
              { src: "/images/HouseOfParliament.png", caption: "The Palace of Westminster: Gothic Revival deployed at the height of empire. A Victorian building that insists it has always existed." },
              { src: "/images/HouseOfParliament2.png", caption: "Westminster's riverside silhouette — designed to be legible from a distance, an unmistakable assertion of institutional permanence." },
            ]}
          />
        </RevealBlock>

        {/* Stadium & Concert Hall */}
        <RevealBlock>
          <SectionLabel>Stadium & Concert Hall</SectionLabel>
          <BodyText>
            Moving from governance to civic culture, the contrast between the Panathenaic Stadium (Kallimarmaro) and the Royal Albert Hall mirrors similarly the effects of vernacular building. The Kallimarmaro, reconstructed entirely in locally sourced Pentelic marble for the first modern Olympic Games in 1896, is a deliberate reconstruction of the original — placing its audience in an authentic, classical Greek environment. There are no walls enclosing the experience and the city remains visible throughout. No extra structures, grand gates or facades are erected beside it, so as not to tarnish the aesthetic simplicity of classical Athenian architecture. The Royal Albert Hall, completed in 1871, operates on the opposite scale. It is a sealed Victorian rotunda, opulent and imposing, that turns its back on the streets and creates a hermetically protected interior world of culture. Its canon — a mix of Greco-Roman facades and Byzantine dome — elevates it to a new-age Pantheon. To enter it is to leave the city behind entirely. Both buildings were constructed as monuments to civilisational achievement: the first by a nation reclaiming its ancient identity after centuries of foreign occupation, the other by an empire at the height of its confidence. Greece uses its own ancient architecture to mend a connection to a glorious past considered severed. Britain uses foreign canons — developed in Greece — to crown itself as the modern evolution of that same past. Greek public culture, even at its most monumental, faces outwards. British public culture, even at its most celebratory, faces inwards.
          </BodyText>
        </RevealBlock>

        <RevealBlock>
          <ImageSlideshow
            alt="Stadium and concert hall comparison"
            slides={[
              { src: "/images/kallimarmaro.png", caption: "The Panathenaic Stadium (Kallimarmaro), Athens — open to the city, clad entirely in Pentelic marble. A reconstruction that makes no pretence of innovation." },
              { src: "/images/kallimarmaro2.png", caption: "No gates, no enclosure: the Kallimarmaro places the athlete and the spectator inside history, with the living city as its backdrop." },
              { src: "/images/RoyalAlbertHall.png", caption: "The Royal Albert Hall, London — a sealed Victorian rotunda that removes its audience from the city entirely. Culture as interior world." },
              { src: "/images/RoyalAlbertHall2.png", caption: "Byzantine dome, Greco-Roman colonnades, industrial engineering: Britain crowns itself heir to the classical tradition through architectural quotation." },
            ]}
          />
        </RevealBlock>

        {/* Square & Boulevard */}
        <RevealBlock>
          <SectionLabel>The Square & The Boulevard</SectionLabel>
          <BodyText>
            The third and perhaps most revealing comparison operates not at the scale of a single building but at the scale of urban space itself. Syntagma Square and the civic geography of Central London around Westminster and Whitehall represent two entirely different theories of how power should relate spatially to its citizens. Syntagma is organised around a square: an open, ground-level space facing the Monument of the Unknown Soldier where the citizen occupies the centre and the institutional buildings arrange themselves as backdrop around the periphery. Power frames the edges. The people hold the middle. It is worth noting that Syntagma — meaning Constitution Square — was named to commemorate the granting of the Greek constitution in 1843, making it not merely adjacent to political history but the very site where citizens physically gathered to demand and receive it. The area around Westminster operates on a different spatial grammar entirely: broad processional routes, Corinthian rhythms, large-scale bronzes and high fence gates. A public space structured around movement and strategically managed spectacle. You pass through Central London. One occupies Syntagma. Hannah Arendt's observation that public space is a region of collective appearance — where citizens become politically real through their physical gathering — highlights this difference acutely.³ A square enables a different quality of civic presence than a processional boulevard. The first presupposes an active citizenry that can assemble. The other presupposes an active institution that can circulate.
          </BodyText>
        </RevealBlock>

        {/* Mythological system */}
        <RevealBlock>
          <BodyText>
            Reading these three comparisons together, we can see what Roland Barthes would call a mythological system which is a set of cultural narratives that canonical architecture naturalises so thoroughly that they begin to feel like simple facts about the world rather than deliberate constructions.² Britain's canonical buildings collectively argue that physical presence, permanence and continuity, both for the people and their government, is their identity. Architecture is made to be immortal, just like the institutions. Greece's canonical buildings argue that character and identity are innate and get inherited directly from the land at ground level: marble stadiums extending horizontally instead of vertically, open squares surrounded by classical stoae and open Doric atriums rather than towering bronzes and larger-than-life porticoes. Neither argument is more sophisticated than the other. Each produces a different quality of relationship between the subject and the institutions that govern them, and a different image of that nation in the eyes of the world looking in.
          </BodyText>
        </RevealBlock>

        {/* Grandeur */}
        <RevealBlock>
          <SectionLabel>Living with Grandeur</SectionLabel>
          <BodyText>
            The buildings a society chooses to elevate do not just stay outside when you walk through the door. There is something in the Greek relationship with grandeur that has always struck me as unintimidated. Greeks often sit in the shadow of an ancient ruin and argue loudly about football. They will eat on the steps of a neoclassical building without a second thought about the colonnades of the temple opposite them. The monument is theirs and is familiar, it is part of the furniture of daily life rather than something to be hushed in front of. British people carry themselves differently around their canonical spaces. There is a sense of reverence that does not exist when they walk down the local high street. It only happens when people move through the dedicated landmarks of a legacy that was built, not inherited. A sense that the building deserves a certain kind of behaviour from you. The Greek relationship with greatness is inherited and remains casual. It is something you live inside of every day. The British relationship with greatness is performed within intentional spaces and is therefore deliberate both in its scale and message. It is something you dress for, or rather, something that dresses you.
          </BodyText>
        </RevealBlock>

        {/* Closing */}
        <RevealBlock>
          <BodyText>
            Before I arrived in England I had already built it in my head through movies, stereotypes and the like. Spires, castle towers, triumphal arches, the weight of it all. What I found instead was a red brick terrace on an ordinary street with a wheelie bin outside and a small overgrown gate. That separation between the monument and the street is, I think, the most honest summary of what architecture has taught me about people. British people I have known tend to carry themselves with an unmistakable sense of forward momentum. In a sense both quiet and loud. They live for the future through the present. And yet these same people will also confess, usually after a pint or two, that what they actually want is something simpler. A cottage and a slower life. The thatched roof lives inside the British zeitgeist as a dream precisely because the driven, organised, identity-driven life the architecture otherwise produces leaves something unmet. Greeks carry almost an opposite tension — living in the present through the past. More spontaneously, more in the present tense, shaped by an ancient canonical inheritance that doesn't need to evolve in order to mean something. The Cycladic house has no ornamentation because it needs none. And in my experience, neither does the average Greek sense of self.
          </BodyText>
        </RevealBlock>

        <RevealBlock>
          <BodyText closing>
            Having grown up inside one of these mythological systems and learned to navigate the other, I find that the most valuable ability for someone to develop is to always see how even the simplest stone in the corner of our pictures has a story to tell about us.          </BodyText>
        </RevealBlock>

        {/* References */}
        <RevealBlock>
          <div style={{ borderTop: "1px solid #d6d0c4", marginTop: "2rem", paddingTop: "2.5rem" }}>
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