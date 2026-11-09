"use client";
import { MagneticButton } from "@/components/MagneticControl";
import { useModals } from "./modals/ModalContext";
import styles from "./LogoFilm.module.css";

export function LogoFilm({label="Watch JIO Marketing brand film"}:{label?:string}) {
  const {open}=useModals();
  return <MagneticButton className={styles.trigger} type="button" aria-haspopup="dialog" onClick={event=>open({type:"film"},event.currentTarget)}><span className={styles.play} aria-hidden="true">▷</span>{label}<span className={styles.duration}>00:10</span></MagneticButton>;
}
