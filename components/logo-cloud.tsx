import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { ProgressiveBlur } from '@/components/ui/progressive-blur'

export default function LogoCloud() {
    return (
        <section className="bg-background overflow-hidden py-12">
            <div className="group relative m-auto max-w-7xl px-6">
                <div className="flex flex-col items-center md:flex-row">
                    <div className="md:max-w-44 md:border-r md:pr-6">
                        <p className="text-end text-sm">You can trade on</p>
                    </div>
                    <div className="relative py-6 md:w-[calc(100%-11rem)]">
                        <InfiniteSlider
                            speedOnHover={20}
                            speed={40}
                            gap={112}>
                            <div className="flex items-center">
                                <img
                                    className="mx-auto h-7 w-auto dark:invert"
                                    src="/comex.png"
                                    alt="comex"
                                    height="28"
                                    width="100"
                                    style={{ WebkitTransform: 'translateZ(0)' }}
                                />
                            </div>

                            <div className="flex items-center">
                                <img
                                    className="mx-auto h-7 w-auto dark:invert"
                                    src="/forex.png"
                                    alt="forex"
                                    height="28"
                                    width="100"
                                    style={{ WebkitTransform: 'translateZ(0)' }}
                                />
                            </div>
                            <div className="flex items-center">
                                <img
                                    className="mx-auto h-7 w-auto dark:invert"
                                    src="/futures.png"
                                    alt="futures"
                                    height="28"
                                    width="100"
                                    style={{ WebkitTransform: 'translateZ(0)' }}
                                />
                            </div>
                            <div className="flex items-center">
                                <img
                                    className="mx-auto h-7 w-auto dark:invert"
                                    src="/options.png"
                                    alt="options"
                                    height="28"
                                    width="100"
                                    style={{ WebkitTransform: 'translateZ(0)' }}
                                />
                            </div>
                            <div className="flex items-center">
                                <img
                                    className="mx-auto h-7 w-auto dark:invert"
                                    src="/usstocks.png"
                                    alt="usstocks"
                                    height="28"
                                    width="100"
                                    style={{ WebkitTransform: 'translateZ(0)' }}
                                />
                            </div>
                            
                        </InfiniteSlider>

                        <div className="bg-linear-to-r from-background absolute inset-y-0 left-0 w-20"></div>
                        <div className="bg-linear-to-l from-background absolute inset-y-0 right-0 w-20"></div>
                        <ProgressiveBlur
                            className="pointer-events-none absolute left-0 top-0 h-full w-20"
                            direction="left"
                            blurIntensity={1}
                        />
                        <ProgressiveBlur
                            className="pointer-events-none absolute right-0 top-0 h-full w-20"
                            direction="right"
                            blurIntensity={1}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
