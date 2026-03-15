"use client";
import styles from "./css/styles.module.css";
import { useInView } from "@/utilities";
import Image from "next/image";
import img_src from "@/config/image_src/assets.json";

export default function Banner() {
    const { ref: title, isInView: titleIsInView } = useInView<HTMLDivElement>(true);
    const { ref: subTitle, isInView: subTitleIsInView } = useInView<HTMLDivElement>(true);

    return(
        <section className={styles.container} >
            <div className="wrapper">
                <div  className={styles.banner_contain} >
                    <h2>
                        Hellow
                    </h2>
                    <h1 ref={title} style={{ '--fade-in' : titleIsInView ? 1 : 0 } as React.CSSProperties}>
                        <span>C</span>
                        <span>o</span>
                        <span>r</span>
                        <span>d</span>
                        <span>y</span>
                        <span>S</span>
                        <span>t</span>
                        <span>a</span>
                        <span>c</span>
                        <span>k</span>
                        <span>X</span>
                    </h1>
                    <h3 ref={subTitle} style={{ '--fade-in-h3' : subTitleIsInView ? 1 : 0} as React.CSSProperties }>
                        <span>Open</span> 
                        <span>Source</span> 
                        <span>Software</span> 
                        <span>Developer</span>
                    </h3>
                    <figure className={styles.profile} >
                        <Image
                        src={img_src.profile}
                        alt="Profile"
                        title="Profile"
                        width={200}
                        height={200}
                        />
                    </figure>
                </div>
            </div>
        </section>
    );
}