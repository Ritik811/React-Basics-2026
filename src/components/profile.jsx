import { ProfileCard } from "./profileCard";

export const Profile = () => {
  return (
    <>
      <div>
        <h1>Profile Card Challenge</h1>
        <ProfileCard
          name="Alice"
          age={30}
          greeting={
            <div>
              <strong>Hi, Alice have a wonderful day</strong>
            </div>
          }
        >
          <p>Hobbie: Reading,PlayeGame</p>
          <button>Contact</button>
        </ProfileCard>

        <ProfileCard
          name="BoB"
          age={22}
          greeting={
            <div>
              <strong>Hi, BoB have a wonderful day</strong>
            </div>
          }
        >
          <p>Hobbie: Reading,PlayeGame</p>
          <button>Contact</button>
        </ProfileCard>
      </div>
    </>
  );
};
