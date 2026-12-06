/* Role-specific training workspace. Fictional, session-only state; no server authorization. */
const trainingViews={
 student:{title:'Моё обучение',nav:'Обучение',icon:'school',hero:'Реставрация ванн акрилом и мрамором',desc:'Единый курс · 3 модуля · 8 уроков',action:'Продолжить обучение'},
 master:{title:'Профессиональное развитие',nav:'Развитие',icon:'tools',hero:'Повышайте квалификацию',desc:'Проверенные материалы и опыт коллег',action:'Открыть базу знаний',route:'knowledge'},
 teacher:{title:'Наставничество',nav:'Ученики',icon:'people',hero:'Работы на проверке',desc:'Назначенные ученики и обратная связь',action:'Проверить задания',route:'assignments'},
 moderator:{title:'Контроль обучения',nav:'Контроль',icon:'shield',hero:'Активность учеников',desc:'Наблюдение и модерация',action:'Открыть мониторинг',route:'training-monitor'},
 administrator:{title:'Управление обучением',nav:'Обучение',icon:'school',hero:'Учебная программа',desc:'1 курс · 3 модуля · 8 уроков',action:'Редактировать программу',route:'training-edit'}
};
const trainingView=()=>trainingViews[demoRole];
const canStudy=()=>demoRole==='student'&&!trainingGraduated;
const canReadCourse=()=>demoRole!=='master'||trainingGraduated;
const canReview=()=>['teacher','administrator'].includes(demoRole);
const canMonitor=()=>['teacher','moderator','administrator'].includes(demoRole);
let trainingGraduated=false;
const passedLessons=new Set([0,1]);
let assignmentStatus='В работе',submissionText='';
const reviewHistory=[];
const courseProgress=()=>Math.round(passedLessons.size/courses[0].lessons.length*100);
const nextLesson=()=>courses[0].lessons.findIndex((_,i)=>!passedLessons.has(i));
const trainingComplete=()=>nextLesson()===-1&&assignmentStatus==='Принято';
const trainingNames={student:'Андрей Соколов',master:'Дмитрий Орлов',teacher:'Сергей Волков',moderator:'Модератор сообщества',administrator:'Команда Союза'};
const demoPerson=()=>({student:'andrey',master:'dmitry',teacher:'sergey',moderator:'admin',administrator:'admin'}[demoRole]);
function trainingHome(){
 const v=trainingView(),r=demoRole;
 const hero=panel('<div class="course training-hero"><div class="row">'+tile(v.icon,'sand')+'<div class="grow"><h2>'+(r==='student'?esc(courses[0].title):v.hero)+'</h2><p class="muted small">'+v.desc+'</p></div></div>'+(r==='student'?progress(courseProgress()):'')+btn(r==='student'&&trainingGraduated?'Пройденный курс':v.action,r==='student'?(nextLesson()<0?'course/basics':'lesson/basics/'+nextLesson()):v.route,'arrow')+'</div>');
 let rows='';
 if(r==='student') rows=row('course/basics','Программа курса','3 модуля · 8 уроков','book','blue')+row('assignments','Практические задания',assignmentStatus,'check','sand')+row('room/student_questions','Обратная связь','Вопросы наставнику','chat','green')+row('training-achievements','Мои достижения','Результаты обучения','check','green');
 if(r==='master') rows=row('knowledge','База знаний','Технологии и инструкции','book','green')+row('section/workshop','Профессиональные материалы','Рекомендации и опыт коллег','tools','blue')+row('portfolio','Разбор работ','Практические примеры','image','sand')+row('training-catalog','Повышение квалификации','Доступные программы','school','green')+(trainingGraduated?row('course/basics','Пройденное обучение','Архив курса','book','blue'):'');
 if(r==='teacher') rows=row('training-monitor','Мои ученики','Назначенная учебная группа','people','blue')+row('assignments','Проверка заданий',assignmentStatus,'check','sand')+row('room/student_questions','Вопросы учеников','Обратная связь','chat','green')+row('course/basics','Учебная программа','Просмотр материалов','book','blue');
 if(r==='moderator') rows=row('training-monitor','Учащиеся','Активность и прогресс','people','blue')+row('section/learning','Обсуждения','Модерация вопросов и ответов','chat','green')+row('admin-reports','Обращения','Жалобы и нарушения','flag','sand')+row('course/basics','Учебная программа','Только просмотр','book','blue');
 if(r==='administrator') rows=row('training-edit','Курсы и уроки','Редактирование программы','book','blue')+row('training-monitor','Ученики и наставники','Назначение и доступ','people','green')+row('assignments','Практические задания','Проверка работ','check','sand')+row('training-monitor','Статистика','Успеваемость и активность','eye','blue');
 return title(v.title,'Рабочее пространство · '+roleViews[r].name)+hero+panel(rows)+note('Демонстрационный режим. Данные не отправляются на сервер.');
}
function trainingAssignments(){
 if(demoRole!=='student'&&!canMonitor())return notFound();
 return title(demoRole==='student'?'Задания':'Практические работы','Индивидуальные работы · демонстрационные данные')+panel(row('assignment','Подготовка поверхности',demoRole==='student'?assignmentStatus:'Андрей Соколов · '+assignmentStatus,'check','sand'))+note('Доступ: ученик, назначенный наставник и уполномоченная администрация.');
}
function trainingAssignment(){
 if(demoRole!=='student'&&!canMonitor())return notFound();
 const base=title('Подготовка поверхности','Практическое задание · акрил и мрамор')+panel('<article class="article"><h2>Задание</h2><p>Опишите исходное покрытие, материалы и результат работы.</p>'+pill(assignmentStatus,'green')+'</article>');
 const feedback=reviewHistory.length?panel('<article class="article"><h2>История проверки</h2>'+reviewHistory.map(x=>'<div>'+pill(x.status,'green')+'<p>'+esc(x.comment||'Без дополнительных замечаний')+'</p></div>').join('')+'</article>'):'';
 if(demoRole==='student')return base+feedback+(canStudy()&&['В работе','На доработке','Не начато'].includes(assignmentStatus)?panel('<form class="pad form" id="training-submit"><div class="field"><label for="work-comment">Описание работы</label><textarea id="work-comment" required placeholder="Что вы сделали?">'+esc(submissionText)+'</textarea></div>'+attachmentControl('Прикрепить фотографии','image')+'<button type="submit" class="btn btn-primary form-submit">Отправить наставнику</button></form>'):note(assignmentStatus==='Принято'?'Работа принята':'Работа ожидает проверки'));
 return base+panel('<article class="article"><h2>Работа ученика</h2><p>Андрей Соколов</p><p>'+esc(submissionText||'Работа ещё не отправлена')+'</p></article>')+feedback+(canReview()&&assignmentStatus==='На проверке'?panel('<form class="pad form" id="training-review"><div class="field"><label for="review-comment">Замечания и рекомендации</label><textarea id="review-comment"></textarea></div><button type="button" class="btn btn-primary" data-action="training-accept">Принять работу</button><button type="button" class="btn btn-secondary" data-action="training-revise">Вернуть на доработку</button></form>'):note('Режим просмотра'));
}
function trainingMonitor(){
 if(!canMonitor())return notFound();
 return title(demoRole==='teacher'?'Мои ученики':'Мониторинг обучения','Демонстрационные данные')+panel('<div class="pad stack">'+byline('andrey')+progress(courseProgress())+pill(assignmentStatus,'green')+btn('Практическая работа','assignment','check')+'</div>')+(demoRole==='administrator'&&trainingComplete()&&!trainingGraduated?'<button class="btn btn-primary btn-block" data-action="training-graduate">Подтвердить завершение обучения</button>':'')+(trainingGraduated?note('Обучение завершено · доступ к пройденному курсу сохранён'):'')+(demoRole==='administrator'?note('В рабочей версии здесь будут назначения наставников и зачисление. В макете один вымышленный ученик.'):'');
}
function trainingEdit(){
 if(demoRole!=='administrator')return notFound();
 const c=courses[0];
 return title('Редактирование программы','Локальный предпросмотр изменений')+panel('<form class="pad form" id="training-edit-form"><div class="field"><label for="course-name">Название курса</label><input id="course-name" required value="'+esc(c.title)+'"></div>'+c.modules.map(mod=>'<h3>'+esc(mod.title)+'</h3>'+c.lessons.slice(mod.start,mod.end).map((l,j)=>'<div class="field"><label for="lesson-name-'+(mod.start+j)+'">Урок '+(mod.start+j+1)+'</label><input required id="lesson-name-'+(mod.start+j)+'" value="'+esc(l)+'"></div>').join('')).join('')+'<button type="submit" class="btn btn-primary">Сохранить в демо</button></form>')+note('Изменения действуют только в текущем сеансе.');
}
function trainingAchievements(){if(demoRole!=='student'&&!(demoRole==='master'&&trainingGraduated))return notFound();return title('Мои достижения','Результаты прохождения курса')+panel('<div class="pad stack">'+progress(courseProgress())+pill(assignmentStatus,'green')+note(trainingGraduated?'Обучение подтверждено администрацией':trainingComplete()?'Ожидает подтверждения администрацией':'Продолжайте обучение')+'</div>')}
function trainingCatalog(){if(demoRole!=='master')return notFound();return title('Повышение квалификации','Дополнительные программы')+note('Доступ к новым курсам предоставляется отдельно от роли мастера. Пока дополнительных программ нет.')+btn('База знаний','knowledge','book')}
function handleTrainingAction(act){
 if(act==='lesson-done'){const [key,id,n]=current().split('/');if(canStudy()&&key==='lesson'&&id==='basics'&&Number.isInteger(Number(n))&&Number(n)>=0&&Number(n)<courses[0].lessons.length){passedLessons.add(Number(n));render()}return true}
 if(act==='training-accept'||act==='training-revise'){if(canReview()&&current()==='assignment'&&assignmentStatus==='На проверке'){const comment=content.querySelector('#review-comment')?.value.trim()||'';if(act==='training-revise'&&!comment){showToast('Укажите замечания');return true}assignmentStatus=act==='training-accept'?'Принято':'На доработке';reviewHistory.push({status:assignmentStatus,comment});render()}return true}
 if(act==='training-graduate'){if(demoRole==='administrator'&&trainingComplete()&&!trainingGraduated){trainingGraduated=true;render()}return true}
 return false;
}
function handleTrainingSubmit(e){
 if(e.target.id==='training-submit'){e.preventDefault();if(canStudy()&&['В работе','На доработке','Не начато'].includes(assignmentStatus)){const value=content.querySelector('#work-comment').value.trim();if(value){submissionText=value;assignmentStatus='На проверке';render()}}return true}
 if(e.target.id==='training-edit-form'){e.preventDefault();if(demoRole==='administrator'){const name=content.querySelector('#course-name').value.trim(),lessons=courses[0].lessons.map((_,i)=>content.querySelector('#lesson-name-'+i).value.trim());if(name&&lessons.every(Boolean)){courses[0].title=name;courses[0].lessons=lessons;render();showToast('Сохранено в демо')}}return true}
 return false;
}
