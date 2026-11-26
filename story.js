const Story = (() => {
  const lines = {
    tired: ['今天辛苦了。先喝口水，缓一缓。是事情太多，还是有一件特别让你挂心？','不用今晚就把事情都解决。挑一件最小的，或者先放到明天。你想从哪件说起？'],
    childhood: ['那我讲个故事吧。从前院子里有棵桂花树，小时候的我搬把小板凳坐在树下，怕一阵风把香气吹走。你想听后来吗？','后来下起了雨，我把凳子搬到屋檐下，和家里人边剥豆子边听雨。现在想想，最难忘的倒是那些不赶时间的下午。'],
    cake: ['桂花糕不用做得太甜。先把米粉拌松，再薄薄撒一层桂花，蒸的时候就能闻见香味。想听怎么蒸得松软吗？','粉拌好后别压实，轻轻筛进模具，留一点空隙。第一次少做几块，尝尝再调整。']
  };
  let topic, turn = 0;
  return {
    reset() { topic = undefined; turn = 0; },
    reply(input) {
      const next = /桂花糕|做糕|米粉/.test(input) ? 'cake' : /小时候|童年|讲.*故事|院子/.test(input) ? 'childhood' : /累|辛苦|压力|烦|难过/.test(input) ? 'tired' : undefined;
      if (/自杀|自残|不想活|伤害自己/.test(input)) return '这是剧情演示，不能提供紧急帮助。请先联系身边可信任的人；如果你现在有危险，请立即联系当地紧急服务。';
      if (next && next !== topic) { topic = next; turn = 0; }
      if (topic && (next || /后来|想听|继续|好|嗯|然后|怎么|说吧|是啊|对|太多|挂心|什么/.test(input)) && turn < 2) return lines[topic][turn++];
      if (/谢谢/.test(input)) return '不客气。你愿意坐一会儿，咱们就再说一会儿。';
      if (/你好|奶奶|在吗/.test(input)) return '来，坐一会儿。想说说今天过得怎么样，还是想听个院子里的故事？';
      return '这个话题我还接不上。你愿意聊聊今天的事，还是听个小时候的故事？';
    }
  };
})();
