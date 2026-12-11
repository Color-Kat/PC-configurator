import { arrayRand } from "@/utils/arrayRand.ts";
import fresco from "@assets/Banners/Fresco.webp";
import joker from "@assets/Banners/joker.webp";
import kcas from "@assets/Banners/kcas.webp";
import love from "@assets/Banners/love.webp";
import xeon from "@assets/Banners/xeon.webp";
import { memo, useMemo } from "react";

export const AsideAd2 = memo(() => {

    const goToColorbit = () => {
        window.open('https://colorbit.ru?utm_source=rx4d', '_blank')
    }

    const ad = useMemo(() => arrayRand([
        {
            title: 'Фанат Зеонов?',
            body : <>
                Тогда игра <b>Colorbit</b> точно для Тебя! <br/>
                Собирай компы для майнинга из ДНС, Али, Авито, и многое другое
            </>,
            image: xeon,
            width: 640,
            height: 323,
        },
        {
            title: 'Без ума от компов?',
            body : <>
                Попробуй поиграть в <b>Colorbit</b>! <br/>
                Это игра прямо в браузере, где Вам предстоит собирать компы из ДНС, Али и Авито...
            </>,
            image: love,
            width: 640,
            height: 360,
        },
        {
            title: 'Хочешь взорвать KCAS?',
            body : <>
                В игре <b>Colorbit</b> Вы можете издеваться
                над компами, которые сами соберёте!
            </>,
            image: kcas,
            width: 640,
            height: 360,
        },
        {
            title: 'Жак Фреско',
            body : <>
                уже играет в <b>Colorbit</b>, а ты?
            </>,
            image: fresco,
            width: 640,
            height: 360,
        },
        {
            title: 'Помоги Джокеру',
            body : <>
                подобрать видеокарту для его компьютера. <br/>
                Как насчёт 1050ti?
            </>,
            image: joker,
            width: 640,
            height: 360,
        },
    ]), []);

    return (
        <div
            className="overflow-hidden bg-white bg-opacity-75 rounded-xl shadow-lg p-4 mb-4 flex flex-col justify-between"
            style={{ textWrap: 'pretty' }}
        >
            <div
                className="cursor-pointer flex lg:flex-col sm:flex-row flex-col gap-5"
                onClick={goToColorbit}
            >

                <div>
                    <h2 className="text-xl font-bold text-center text-app-dark">
                        {ad.title}
                    </h2>

                    <p className="text-app-dark mt-2">
                        {ad.body}
                    </p>
                </div>

                <img
                    src={ad.image}
                    width={ad.width}
                    height={ad.height}
                    loading="lazy"
                    decoding="async"
                    alt="Игра про майнинг и компы - Colorbit.ru"
                    className="ml-auto rounded-lg lg:w-full sm:w-72"
                />

            </div>
        </div>
    );
});