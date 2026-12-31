"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import BreadCrum from "./components/BreadCrum";
import Layout from "./(website)/layout";

export default function NotFound() {
    return (
        <Layout>
            <BreadCrum slug="404 Page" />

            <section className="section-space bg-white">
                <div className="site-container flex flex-col items-center text-center">
                    <Image src="/assets/img/404.png" alt="" width={771} height={434} className="w-full max-w-[640px] h-auto mb-10" />
                    <h2 className="section-title mb-4">Page Not Found</h2>
                    <p className="section-text mb-8">
                        Something went wrong, looks like this page doesn&apos;t exist anymore.
                    </p>
                    <Link href="/">
                        <Button type="primary" size="large" className="btn-main">
                            Go To Homepage <ArrowRightOutlined />
                        </Button>
                    </Link>
                </div>
            </section>
        </Layout>
    );
}
