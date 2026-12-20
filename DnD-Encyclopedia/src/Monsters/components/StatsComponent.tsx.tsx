import type { MonsterDetail } from "../api/MonsterApi";
import StatsRowComponent from "./StatsRowComponent";

type MonsterDetailProps = {
  item: MonsterDetail;
};

function StatsComponent({ item }: MonsterDetailProps) {
  return (
    <div className="detail-box">
      <h2>Stats</h2>
      <p>AC: {String(item.armor_class[0]?.value ?? "none")}</p>
      <p>
        HP: {item.hit_points}/ {item.hit_points_roll}
      </p>
      <p>
        Challenge rating: {item.challenge_rating} | {item.xp} XP
      </p>
      <p>
        Speed:
        {[
          item.speed.walk && `walk ${item.speed.walk}`,
          item.speed.swim && `swim ${item.speed.swim}`,
          item.speed.fly && `fly ${item.speed.fly}`,
          item.speed.burrow && `burrow ${item.speed.burrow}`,
          item.speed.climb && `climb ${item.speed.climb}`,
        ]
          .filter(Boolean)
          .join(", ") || "none"}
      </p>
      <StatsRowComponent item={item} />
    </div>
  );
}

export default StatsComponent;
