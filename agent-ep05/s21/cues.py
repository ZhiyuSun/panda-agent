C = dict(two=at(0, '两个词'), wf=at(1, '工作流'), fixed=at(1, '写死'), st1=at(1, '查日历'), st2=at(1, '查航班'), st3=at(1, '订票'), one=at(1, '某一步'),
    ag=at(2, '让模型自己决定'), next=at(2, '下一步'), stop=at(2, '什么时候停'), loop=at(2, '循环'), stable=at(3, '稳'), test=at(3, '好测试'), cheap=at(3, '省钱'),
    flex=at(4, '灵活'), turn=at(4, '换条路'), rule=at(5, '能写死的就写死'), exp=at(6, '比如报销'), towf=at(6, '就用工作流'), vague=at(7, '说不清'), team=at(7, '团建安排好'), toag=at(7, '交给 Agent'),
    kinds=at(8, '几种'), chain=at(8, '串起来'), route=at(8, '先分类'), par=at(8, '同时做'), sum=at(8, '汇总'), mix=at(9, '混着用'), inner=at(9, '放一个 Agent'), tool=at(9, '固定流程'), rhyme=at(10, '记住'), end=DUR)
KEY = ['工作流', '写死', '某一步', '自己决定', '什么时候停', '循环', '稳', '好测试', '省钱', '灵活', '换条路', '能写死的就写死', '报销', '说不清', '交给 Agent', '串起来', '先分类', '同时做', '汇总', '混着用', '说不清再交给它']
