import styles from "@/styles/Home.module.css";
import { useRouter } from "next/router";
import UserLayout from "@/layout/UserLayout/layout";

export default function Home() {
  const router = useRouter();
  return (
    <UserLayout>
      <div className={styles.container}>
        <div className={styles.mainContainer}>
          <div className={styles.mainContainer_left}>
            <p>Connect with Friends without Exaggerattion</p>
            <p>A True social medua platfirm with stories no blufs!</p>

            <div onClick={() => {
              router.push("/login")
            }} className={styles.buttonJoin}>
              <p>Join Now</p>
            </div>

          </div>
          <div className={styles.mainContainer_right}>
            <img src="images/home_connection.png" alt="" />
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
