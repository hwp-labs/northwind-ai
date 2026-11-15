import { transformEpisode } from "@/lib/podcast/episodes/utils";
import { CardBuilder } from "../../card-builder";
import { Builder } from "./builder";
import { Card } from "./card";

interface Props {
  page?: number;
}

export const QversePostCard = ({ page = 1 }: Props) => {
  //
  return (
    <>
      <CardBuilder.Header />
      <Builder.Container>
        <Builder.Hero />
        <ul className="mt-4 flex flex-col items-start">
          <Card
            {...{
              icon: "/uploads/podcast/avatar-toluwawemimo.png",
              name: "Scrum Ceremonies, Jollof Rice & Beans",
              description: "Tolulope Oluwawemimo",
              posted: "Sun, 22 Nov 2026 | 7PM",
              verified: true,
            }}
          />
          <Card
            {...{
              icon: "/uploads/podcast/avatar-etugbeh.png",
              name: "Smart Libraries: RAG & NL2SQL Technique",
              description: "Emmanuel Tugbeh",
              posted: "Sun, 29 Nov 2026 | 7PM",
              verified: true,
            }}
          />
          <Card
            {...{
              icon: "/uploads/podcast/avatar-cijere.jpg",
              name: "AI-Enabled Hiring & Human Judgement",
              description: "Chiamaka Ijere",
              posted: "Sun, 6 Dec 2026 | 7PM",
              // verified: true,
            }}
          />
        </ul>
        <section className="flex-row-ce -mt-10">
          <Builder.CtaBtn />
        </section>
      </Builder.Container>
    </>
  );
};
