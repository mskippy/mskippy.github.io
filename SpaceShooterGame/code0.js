gdjs.Level_321Code = {};
gdjs.Level_321Code.localVariables = [];
gdjs.Level_321Code.idToCallbackMap = new Map();
gdjs.Level_321Code.GDEnemy1Objects1_1final = [];

gdjs.Level_321Code.GDMeteorObjects1_1final = [];

gdjs.Level_321Code.GDPlayerObjects1_1final = [];

gdjs.Level_321Code.GDbackgroundObjects1= [];
gdjs.Level_321Code.GDbackgroundObjects2= [];
gdjs.Level_321Code.GDPlayerObjects1= [];
gdjs.Level_321Code.GDPlayerObjects2= [];
gdjs.Level_321Code.GDbulletObjects1= [];
gdjs.Level_321Code.GDbulletObjects2= [];
gdjs.Level_321Code.GDSpawnPointObjects1= [];
gdjs.Level_321Code.GDSpawnPointObjects2= [];
gdjs.Level_321Code.GDEnemy1Objects1= [];
gdjs.Level_321Code.GDEnemy1Objects2= [];
gdjs.Level_321Code.GDMeteorObjects1= [];
gdjs.Level_321Code.GDMeteorObjects2= [];
gdjs.Level_321Code.GDHealthTextObjects1= [];
gdjs.Level_321Code.GDHealthTextObjects2= [];
gdjs.Level_321Code.GDScoreTextObjects1= [];
gdjs.Level_321Code.GDScoreTextObjects2= [];
gdjs.Level_321Code.GDEnemy1BulletObjects1= [];
gdjs.Level_321Code.GDEnemy1BulletObjects2= [];
gdjs.Level_321Code.GDGetReadyObjects1= [];
gdjs.Level_321Code.GDGetReadyObjects2= [];
gdjs.Level_321Code.GDGameOverObjects1= [];
gdjs.Level_321Code.GDGameOverObjects2= [];


gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDbulletObjects1Objects = Hashtable.newFrom({"bullet": gdjs.Level_321Code.GDbulletObjects1});
gdjs.Level_321Code.asyncCallback9931988 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level_321Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("GetReady"), gdjs.Level_321Code.GDGetReadyObjects2);
{for(var i = 0, len = gdjs.Level_321Code.GDGetReadyObjects2.length ;i < len;++i) {
    gdjs.Level_321Code.GDGetReadyObjects2[i].hide();
}
}
gdjs.Level_321Code.localVariables.length = 0;
}
gdjs.Level_321Code.idToCallbackMap.set(9931988, gdjs.Level_321Code.asyncCallback9931988);
gdjs.Level_321Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level_321Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Level_321Code.asyncCallback9931988(runtimeScene, asyncObjectsList)), 9931988, asyncObjectsList);
}
}

}


};gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDSpawnPointObjects1Objects = Hashtable.newFrom({"SpawnPoint": gdjs.Level_321Code.GDSpawnPointObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1Objects1Objects = Hashtable.newFrom({"Enemy1": gdjs.Level_321Code.GDEnemy1Objects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1BulletObjects1Objects = Hashtable.newFrom({"Enemy1Bullet": gdjs.Level_321Code.GDEnemy1BulletObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Level_321Code.GDPlayerObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDSpawnPointObjects1Objects = Hashtable.newFrom({"SpawnPoint": gdjs.Level_321Code.GDSpawnPointObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDMeteorObjects1Objects = Hashtable.newFrom({"Meteor": gdjs.Level_321Code.GDMeteorObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDbulletObjects1Objects = Hashtable.newFrom({"bullet": gdjs.Level_321Code.GDbulletObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1Objects1Objects = Hashtable.newFrom({"Enemy1": gdjs.Level_321Code.GDEnemy1Objects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1BulletObjects1Objects = Hashtable.newFrom({"Enemy1Bullet": gdjs.Level_321Code.GDEnemy1BulletObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Level_321Code.GDPlayerObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1Objects2Objects = Hashtable.newFrom({"Enemy1": gdjs.Level_321Code.GDEnemy1Objects2});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Level_321Code.GDPlayerObjects2});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDMeteorObjects2Objects = Hashtable.newFrom({"Meteor": gdjs.Level_321Code.GDMeteorObjects2});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Level_321Code.GDPlayerObjects2});
gdjs.Level_321Code.asyncCallback10972852 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level_321Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1", false);
}
gdjs.Level_321Code.localVariables.length = 0;
}
gdjs.Level_321Code.idToCallbackMap.set(10972852, gdjs.Level_321Code.asyncCallback10972852);
gdjs.Level_321Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level_321Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Level_321Code.asyncCallback10972852(runtimeScene, asyncObjectsList)), 10972852, asyncObjectsList);
}
}

}


};gdjs.Level_321Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy1"), gdjs.Level_321Code.GDEnemy1Objects1);
gdjs.copyArray(runtimeScene.getObjects("HealthText"), gdjs.Level_321Code.GDHealthTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.Level_321Code.GDScoreTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Level_321Code.GDSpawnPointObjects1);
gdjs.copyArray(runtimeScene.getObjects("background"), gdjs.Level_321Code.GDbackgroundObjects1);
{for(var i = 0, len = gdjs.Level_321Code.GDbackgroundObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDbackgroundObjects1[i].setXOffset(gdjs.Level_321Code.GDbackgroundObjects1[i].getXOffset() + (1));
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("Scale").setScale(0.6);
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDEnemy1Objects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemy1Objects1[i].getBehavior("Scale").setScale(0.6);
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].rotateTowardPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 0, runtimeScene);
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDHealthTextObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDHealthTextObjects1[i].setBBText("Health: " + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString());
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDScoreTextObjects1[i].setBBText("Score: " + runtimeScene.getGame().getVariables().getFromIndex(1).getAsString());
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDSpawnPointObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDSpawnPointObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);
gdjs.Level_321Code.GDbulletObjects1.length = 0;

{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("FireBullet").FireTowardPosition((gdjs.Level_321Code.GDPlayerObjects1[i].getPointX("ShootPoint")), (gdjs.Level_321Code.GDPlayerObjects1[i].getPointY("ShootPoint")), gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDbulletObjects1Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 500, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("GameOver"), gdjs.Level_321Code.GDGameOverObjects1);
{for(var i = 0, len = gdjs.Level_321Code.GDGameOverObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDGameOverObjects1[i].hide();
}
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(5);
}

{ //Subevents
gdjs.Level_321Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemySpawn");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "MeteorSpawn");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemyShoot");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Level_321Code.GDSpawnPointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "EnemySpawn") >= 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDSpawnPointObjects1Objects);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);
/* Reuse gdjs.Level_321Code.GDSpawnPointObjects1 */
gdjs.Level_321Code.GDEnemy1Objects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1Objects1Objects, (( gdjs.Level_321Code.GDSpawnPointObjects1.length === 0 ) ? 0 :gdjs.Level_321Code.GDSpawnPointObjects1[0].getPointX("")), (( gdjs.Level_321Code.GDSpawnPointObjects1.length === 0 ) ? 0 :gdjs.Level_321Code.GDSpawnPointObjects1[0].getPointY("")), "");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemySpawn");
}
{for(var i = 0, len = gdjs.Level_321Code.GDEnemy1Objects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemy1Objects1[i].addForceTowardObject((gdjs.Level_321Code.GDPlayerObjects1.length !== 0 ? gdjs.Level_321Code.GDPlayerObjects1[0] : null), 100, 1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "EnemyShoot") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Enemy1"), gdjs.Level_321Code.GDEnemy1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);
gdjs.Level_321Code.GDEnemy1BulletObjects1.length = 0;

{for(var i = 0, len = gdjs.Level_321Code.GDEnemy1Objects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemy1Objects1[i].getBehavior("FireBullet").FireTowardObject((gdjs.Level_321Code.GDEnemy1Objects1[i].getPointX("ShootPoint")), (gdjs.Level_321Code.GDEnemy1Objects1[i].getPointY("ShootPoint")), gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1BulletObjects1Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects, 300, null);
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDEnemy1BulletObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemy1BulletObjects1[i].setZOrder(gdjs.Level_321Code.GDEnemy1BulletObjects1[i].getZOrder() - (1));
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "EnemyShoot");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SpawnPoint"), gdjs.Level_321Code.GDSpawnPointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "MeteorSpawn") >= 5;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDSpawnPointObjects1Objects);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);
/* Reuse gdjs.Level_321Code.GDSpawnPointObjects1 */
gdjs.Level_321Code.GDMeteorObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDMeteorObjects1Objects, (( gdjs.Level_321Code.GDSpawnPointObjects1.length === 0 ) ? 0 :gdjs.Level_321Code.GDSpawnPointObjects1[0].getPointX("")), (( gdjs.Level_321Code.GDSpawnPointObjects1.length === 0 ) ? 0 :gdjs.Level_321Code.GDSpawnPointObjects1[0].getPointY("")), "");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "MeteorSpawn");
}
{for(var i = 0, len = gdjs.Level_321Code.GDMeteorObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDMeteorObjects1[i].addForceTowardObject((gdjs.Level_321Code.GDPlayerObjects1.length !== 0 ? gdjs.Level_321Code.GDPlayerObjects1[0] : null), 50, 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy1"), gdjs.Level_321Code.GDEnemy1Objects1);
gdjs.copyArray(runtimeScene.getObjects("bullet"), gdjs.Level_321Code.GDbulletObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDbulletObjects1Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDEnemy1Objects1 */
/* Reuse gdjs.Level_321Code.GDbulletObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDbulletObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDbulletObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDEnemy1Objects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemy1Objects1[i].returnVariable(gdjs.Level_321Code.GDEnemy1Objects1[i].getVariables().getFromIndex(0)).sub(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy1"), gdjs.Level_321Code.GDEnemy1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDEnemy1Objects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDEnemy1Objects1[i].getVariableNumber(gdjs.Level_321Code.GDEnemy1Objects1[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDEnemy1Objects1[k] = gdjs.Level_321Code.GDEnemy1Objects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDEnemy1Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDEnemy1Objects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDEnemy1Objects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemy1Objects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(1).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy1Bullet"), gdjs.Level_321Code.GDEnemy1BulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1BulletObjects1Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDEnemy1BulletObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDEnemy1BulletObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemy1BulletObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).sub(1);
}
}

}


{

gdjs.Level_321Code.GDEnemy1Objects1.length = 0;

gdjs.Level_321Code.GDMeteorObjects1.length = 0;

gdjs.Level_321Code.GDPlayerObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Level_321Code.GDEnemy1Objects1_1final.length = 0;
gdjs.Level_321Code.GDMeteorObjects1_1final.length = 0;
gdjs.Level_321Code.GDPlayerObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy1"), gdjs.Level_321Code.GDEnemy1Objects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemy1Objects2Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Level_321Code.GDEnemy1Objects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_321Code.GDEnemy1Objects1_1final.indexOf(gdjs.Level_321Code.GDEnemy1Objects2[j]) === -1 )
            gdjs.Level_321Code.GDEnemy1Objects1_1final.push(gdjs.Level_321Code.GDEnemy1Objects2[j]);
    }
    for (let j = 0, jLen = gdjs.Level_321Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_321Code.GDPlayerObjects1_1final.indexOf(gdjs.Level_321Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Level_321Code.GDPlayerObjects1_1final.push(gdjs.Level_321Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Meteor"), gdjs.Level_321Code.GDMeteorObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDMeteorObjects2Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Level_321Code.GDMeteorObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_321Code.GDMeteorObjects1_1final.indexOf(gdjs.Level_321Code.GDMeteorObjects2[j]) === -1 )
            gdjs.Level_321Code.GDMeteorObjects1_1final.push(gdjs.Level_321Code.GDMeteorObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Level_321Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_321Code.GDPlayerObjects1_1final.indexOf(gdjs.Level_321Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Level_321Code.GDPlayerObjects1_1final.push(gdjs.Level_321Code.GDPlayerObjects2[j]);
    }
}
}
{
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() <= 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.Level_321Code.GDEnemy1Objects1_1final, gdjs.Level_321Code.GDEnemy1Objects1);
gdjs.copyArray(gdjs.Level_321Code.GDMeteorObjects1_1final, gdjs.Level_321Code.GDMeteorObjects1);
gdjs.copyArray(gdjs.Level_321Code.GDPlayerObjects1_1final, gdjs.Level_321Code.GDPlayerObjects1);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("GameOver"), gdjs.Level_321Code.GDGameOverObjects1);
/* Reuse gdjs.Level_321Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDGameOverObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDGameOverObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.Level_321Code.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.Level_321Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Level_321Code.GDbackgroundObjects1.length = 0;
gdjs.Level_321Code.GDbackgroundObjects2.length = 0;
gdjs.Level_321Code.GDPlayerObjects1.length = 0;
gdjs.Level_321Code.GDPlayerObjects2.length = 0;
gdjs.Level_321Code.GDbulletObjects1.length = 0;
gdjs.Level_321Code.GDbulletObjects2.length = 0;
gdjs.Level_321Code.GDSpawnPointObjects1.length = 0;
gdjs.Level_321Code.GDSpawnPointObjects2.length = 0;
gdjs.Level_321Code.GDEnemy1Objects1.length = 0;
gdjs.Level_321Code.GDEnemy1Objects2.length = 0;
gdjs.Level_321Code.GDMeteorObjects1.length = 0;
gdjs.Level_321Code.GDMeteorObjects2.length = 0;
gdjs.Level_321Code.GDHealthTextObjects1.length = 0;
gdjs.Level_321Code.GDHealthTextObjects2.length = 0;
gdjs.Level_321Code.GDScoreTextObjects1.length = 0;
gdjs.Level_321Code.GDScoreTextObjects2.length = 0;
gdjs.Level_321Code.GDEnemy1BulletObjects1.length = 0;
gdjs.Level_321Code.GDEnemy1BulletObjects2.length = 0;
gdjs.Level_321Code.GDGetReadyObjects1.length = 0;
gdjs.Level_321Code.GDGetReadyObjects2.length = 0;
gdjs.Level_321Code.GDGameOverObjects1.length = 0;
gdjs.Level_321Code.GDGameOverObjects2.length = 0;

gdjs.Level_321Code.eventsList2(runtimeScene);
gdjs.Level_321Code.GDbackgroundObjects1.length = 0;
gdjs.Level_321Code.GDbackgroundObjects2.length = 0;
gdjs.Level_321Code.GDPlayerObjects1.length = 0;
gdjs.Level_321Code.GDPlayerObjects2.length = 0;
gdjs.Level_321Code.GDbulletObjects1.length = 0;
gdjs.Level_321Code.GDbulletObjects2.length = 0;
gdjs.Level_321Code.GDSpawnPointObjects1.length = 0;
gdjs.Level_321Code.GDSpawnPointObjects2.length = 0;
gdjs.Level_321Code.GDEnemy1Objects1.length = 0;
gdjs.Level_321Code.GDEnemy1Objects2.length = 0;
gdjs.Level_321Code.GDMeteorObjects1.length = 0;
gdjs.Level_321Code.GDMeteorObjects2.length = 0;
gdjs.Level_321Code.GDHealthTextObjects1.length = 0;
gdjs.Level_321Code.GDHealthTextObjects2.length = 0;
gdjs.Level_321Code.GDScoreTextObjects1.length = 0;
gdjs.Level_321Code.GDScoreTextObjects2.length = 0;
gdjs.Level_321Code.GDEnemy1BulletObjects1.length = 0;
gdjs.Level_321Code.GDEnemy1BulletObjects2.length = 0;
gdjs.Level_321Code.GDGetReadyObjects1.length = 0;
gdjs.Level_321Code.GDGetReadyObjects2.length = 0;
gdjs.Level_321Code.GDGameOverObjects1.length = 0;
gdjs.Level_321Code.GDGameOverObjects2.length = 0;


return;

}

gdjs['Level_321Code'] = gdjs.Level_321Code;
