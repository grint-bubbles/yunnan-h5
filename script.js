const data = {

xishuang:{

title:"西双版纳：泼水节再惹争议！竟被曝偷偷举办大型社交实验？",

img:"images/xishuang.png",

text:
"西双版纳涉嫌组织大型陌生人社交活动！\n\n"+
"事发当天。\n\n"+
"数万人手持水盆出现在街头。\n\n"+
"见人就泼。\n\n"+
"现场一度失控。\n\n"+
"更离谱的是——\n\n"+
"被泼的人不仅没有生气，甚至开始反击。\n\n"+
"目前该活动已持续举办多年。\n\n"+
"当地人回应：\n\n"+
"“这叫泼水节。”"

},



shilin:{

title:"石林：集体模仿人类数千年？石林再陷“成精”传闻",

img:"images/shilin.png",

text:
"石林再陷“成精”传闻！\n\n"+
"近日。\n\n"+
"游客上传大量现场照片。\n\n"+
"照片显示：\n\n"+
"部分石头疑似模仿人类动作。\n\n"+
"包括：\n"+
"站岗。\n"+
"发呆。\n"+
"聊天。\n"+
"看热闹。\n\n"+
"对此石林拒绝回应。\n\n"+
"并继续保持站立状态。"

},



erhai:{

title:"洱海：被误会一千多年！终于回应自己到底是不是海",

img:"images/erhai.png",

text:
"最近，有游客提出质疑：\n\n"+
"“名字叫洱海，结果根本不是海？”\n\n"+
"消息曝光后。\n\n"+
"网友迅速分成两派。\n\n"+
"一派认为：\n"+
"“这属于名字诈骗。”\n\n"+
"另一派表示：\n"+
"“长成这样，换我我也叫海。”\n\n"+
"面对持续多年的争议。\n\n"+
"洱海目前仍坚持使用原艺名。"

},



yulong:{

title:"玉龙雪山：又失联了！游客苦等三天仍未见“本尊”",

img:"images/yulong.png",

text:
"玉龙雪山又放游客鸽子了！\n\n"+
"大批游客早起蹲守。\n\n"+
"结果等待六小时后发现：\n\n"+
"玉龙雪山根本没来。\n\n"+
"现场只留下满屏白雾。\n\n"+
"有网友表示：\n\n"+
"“为了看它，我凌晨四点起床。”\n\n"+
"也有人习以为常：\n\n"+
"“玉龙老师一直这样。”\n\n"+
"据统计，玉龙雪山露脸时间至今仍属于玄学范围。"

},



luguhu:{

title:"泸沽湖：恋爱传闻持续千年，到底谈过多少场恋爱？",

img:"images/luguhu.png",

text:
"泸沽湖恋爱热搜连续霸榜1000年！\n\n"+
"据传。\n\n"+
"每年来这里的人都有同一个症状。\n\n"+
"刚到：\n"+
"“我不相信爱情。”\n\n"+
"第二天：\n"+
"“这里好适合恋爱。”\n\n"+
"第三天：\n"+
"“我要永远留在这里。”\n\n"+
"专家表示：\n"+
"原因暂不明确。\n\n"+
"但晚霞可能负有主要责任。"

}

};





function showInfo(place){


let item=data[place];


document.getElementById("popup").style.display="flex";


document.getElementById("placeImg").src=item.img;


document.getElementById("title").innerHTML=item.title;


document.getElementById("text").innerHTML=item.text;


}





function closeInfo(){


document.getElementById("popup").style.display="none";


}





let playing=false;






window.onload=function(){


const startBtn=document.getElementById("startBtn");


const startScreen=document.getElementById("startScreen");


const music=document.getElementById("bgm");




startBtn.addEventListener("click",function(){



// 隐藏开场页

startScreen.classList.add("hide");



// 播放音乐

music.volume=0.5;



music.play().then(function(){


console.log("音乐播放成功");


}).catch(function(error){


console.log("音乐播放失败",error);


});



playing=true;



});



};







function toggleMusic(){



let music=document.getElementById("bgm");



if(playing){


music.pause();



}else{


music.play();



}



playing=!playing;



}