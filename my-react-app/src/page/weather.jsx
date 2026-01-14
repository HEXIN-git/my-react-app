import { useState, useEffect } from 'react';

function Weather() {
    const [weatherData, setWeatherData] = useState(null);   // 保存 API 返回的全部数据
    const [error, setError] = useState(null);               // 保存错误信息

    useEffect(() => {
        fetch("https://www.jma.go.jp/bosai/forecast/data/forecast/130000.json") // 获取东京地区预报
            .then((res) => {                                    // 检查响应是否正常
                if (!res.ok) {
                    throw new Error("Network response was not ok"); // 非 200 的时候抛错
                }
                return res.json();                                // 解析为 JSON
            })
            .then((data) => {
                setWeatherData(data);                             // 保存到 state
            })
            .catch((err) => {
                console.error(err);                               // 控制台输出错误
                setError(err);                                    // 保存错误到 state
            });
    }, []);                                                 // 仅在初次渲染时执行一次

    if (error) {                                            // 如果出错，显示错误信息
        return <p>エラーが発生しました: {error.message}</p>;
    }

    if (!weatherData) {                                     // 数据还没回来时显示加载中
        return <p>読み込み中...</p>;
    }

    // ========== 这里开始从 JSON 里“挑选”要用的数据 ==========

    const todayBlock = weatherData[0];                      // 第一个对象：近几天の予報
    const timeSeries = todayBlock.timeSeries[0];            // timeSeries[0]：天气・风・波
    const times = timeSeries.timeDefines;                   // 时间数组
    const areas = timeSeries.areas;                         // 地域数组

    const tokyoArea = areas.find(                           // 找到 东京地方（code = 130010）
        (area) => area.area.code === "130010"
    );

    if (!tokyoArea) {                                       // 没找到就提示
        return <p>東京地方のデータが見つかりませんでした。</p>;
    }

    return (
        <div>
            <h1>天気（東京地方）</h1>

            <ul>
                {times.map((time, index) => {                     // 遍历每个时间点
                    const date = new Date(time);                    // 把字符串变成 Date 对象

                    const label = date.toLocaleString("ja-JP", {    // 格式化一下日期显示
                        month: "numeric",
                        day: "numeric",
                        hour: "numeric",
                    });

                    const weather = tokyoArea.weathers[index];      // 对应 index 的天气描述
                    const wind = tokyoArea.winds[index];            // 对应 index 的风
                    const wave = tokyoArea.waves[index];            // 对应 index 的波の高さ

                    return (
                        <li key={time} style={{ marginBottom: "1rem" }}> {/* 每个时间一行 */}
                            <strong>{label}</strong><br />             {/* 显示时间 */}
                            天気：{weather}<br />                       {/* 显示天气文案 */}
                            風：{wind}<br />                            {/* 显示风向风速 */}
                            波：{wave}                                  {/* 显示波高 */}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default Weather;
