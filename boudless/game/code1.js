gdjs.Level_321Code = {};
gdjs.Level_321Code.localVariables = [];
gdjs.Level_321Code.idToCallbackMap = new Map();
gdjs.Level_321Code.GDNextLevelObjects1_1final = [];

gdjs.Level_321Code.GDPlayerObjects1_1final = [];

gdjs.Level_321Code.GDBackgroundObjects1= [];
gdjs.Level_321Code.GDBackgroundObjects2= [];
gdjs.Level_321Code.GDPlatformsObjects1= [];
gdjs.Level_321Code.GDPlatformsObjects2= [];
gdjs.Level_321Code.GDFloating_9595PlatformsObjects1= [];
gdjs.Level_321Code.GDFloating_9595PlatformsObjects2= [];
gdjs.Level_321Code.GDPlayerObjects1= [];
gdjs.Level_321Code.GDPlayerObjects2= [];
gdjs.Level_321Code.GDRightEdgeMarkerObjects1= [];
gdjs.Level_321Code.GDRightEdgeMarkerObjects2= [];
gdjs.Level_321Code.GDLeftEdgeMarkerObjects1= [];
gdjs.Level_321Code.GDLeftEdgeMarkerObjects2= [];
gdjs.Level_321Code.GDEnemyObjects1= [];
gdjs.Level_321Code.GDEnemyObjects2= [];
gdjs.Level_321Code.GDcoin_9595pickupObjects1= [];
gdjs.Level_321Code.GDcoin_9595pickupObjects2= [];
gdjs.Level_321Code.GDExitObjects1= [];
gdjs.Level_321Code.GDExitObjects2= [];
gdjs.Level_321Code.GDScoreObjects1= [];
gdjs.Level_321Code.GDScoreObjects2= [];
gdjs.Level_321Code.GDHUDCoinObjects1= [];
gdjs.Level_321Code.GDHUDCoinObjects2= [];
gdjs.Level_321Code.GDHealthObjects1= [];
gdjs.Level_321Code.GDHealthObjects2= [];
gdjs.Level_321Code.GDHealthBoostObjects1= [];
gdjs.Level_321Code.GDHealthBoostObjects2= [];
gdjs.Level_321Code.GDNextLevelObjects1= [];
gdjs.Level_321Code.GDNextLevelObjects2= [];


gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Level_321Code.GDEnemyObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDRightEdgeMarkerObjects1Objects = Hashtable.newFrom({"RightEdgeMarker": gdjs.Level_321Code.GDRightEdgeMarkerObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Level_321Code.GDEnemyObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDLeftEdgeMarkerObjects1Objects = Hashtable.newFrom({"LeftEdgeMarker": gdjs.Level_321Code.GDLeftEdgeMarkerObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Level_321Code.GDPlayerObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDcoin_95959595pickupObjects1Objects = Hashtable.newFrom({"coin_pickup": gdjs.Level_321Code.GDcoin_9595pickupObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Level_321Code.GDPlayerObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDHealthBoostObjects1Objects = Hashtable.newFrom({"HealthBoost": gdjs.Level_321Code.GDHealthBoostObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Level_321Code.GDPlayerObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Level_321Code.GDEnemyObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Level_321Code.GDPlayerObjects1});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Level_321Code.GDEnemyObjects1});
gdjs.Level_321Code.asyncCallback11222668 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level_321Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects2[i].returnVariable(gdjs.Level_321Code.GDPlayerObjects2[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).sub(1);
}
gdjs.Level_321Code.localVariables.length = 0;
}
gdjs.Level_321Code.idToCallbackMap.set(11222668, gdjs.Level_321Code.asyncCallback11222668);
gdjs.Level_321Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level_321Code.localVariables);
for (const obj of gdjs.Level_321Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.Level_321Code.asyncCallback11222668(runtimeScene, asyncObjectsList)), 11222668, asyncObjectsList);
}
}

}


};gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Level_321Code.GDPlayerObjects2});
gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDNextLevelObjects2Objects = Hashtable.newFrom({"NextLevel": gdjs.Level_321Code.GDNextLevelObjects2});
gdjs.Level_321Code.asyncCallback11225476 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level_321Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1", false);
}
gdjs.Level_321Code.localVariables.length = 0;
}
gdjs.Level_321Code.idToCallbackMap.set(11225476, gdjs.Level_321Code.asyncCallback11225476);
gdjs.Level_321Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level_321Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Level_321Code.asyncCallback11225476(runtimeScene, asyncObjectsList)), 11225476, asyncObjectsList);
}
}

}


};gdjs.Level_321Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Health"), gdjs.Level_321Code.GDHealthObjects1);
gdjs.copyArray(runtimeScene.getObjects("Score"), gdjs.Level_321Code.GDScoreObjects1);
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 1024, 5120, 0, "", 0);
}
{for(var i = 0, len = gdjs.Level_321Code.GDScoreObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDScoreObjects1[i].setBBText("Score: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDHealthObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDHealthObjects1[i].setBBText("Health: " + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("LeftEdgeMarker"), gdjs.Level_321Code.GDLeftEdgeMarkerObjects1);
gdjs.copyArray(runtimeScene.getObjects("NextLevel"), gdjs.Level_321Code.GDNextLevelObjects1);
gdjs.copyArray(runtimeScene.getObjects("RightEdgeMarker"), gdjs.Level_321Code.GDRightEdgeMarkerObjects1);
{for(var i = 0, len = gdjs.Level_321Code.GDRightEdgeMarkerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDRightEdgeMarkerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDLeftEdgeMarkerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDLeftEdgeMarkerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDNextLevelObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDNextLevelObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].returnVariable(gdjs.Level_321Code.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(5);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getVariableNumber(gdjs.Level_321Code.GDPlayerObjects1[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("jump");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isFalling() ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getVariableNumber(gdjs.Level_321Code.GDPlayerObjects1[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("fall");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getVariableNumber(gdjs.Level_321Code.GDPlayerObjects1[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("walk");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getVariableNumber(gdjs.Level_321Code.GDPlayerObjects1[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("idle");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Level_321Code.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDEnemyObjects1[i].getVariableString(gdjs.Level_321Code.GDEnemyObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDEnemyObjects1[k] = gdjs.Level_321Code.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemyObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Level_321Code.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDEnemyObjects1[i].getVariableString(gdjs.Level_321Code.GDEnemyObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDEnemyObjects1[k] = gdjs.Level_321Code.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemyObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Level_321Code.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("RightEdgeMarker"), gdjs.Level_321Code.GDRightEdgeMarkerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemyObjects1Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDRightEdgeMarkerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemyObjects1[i].returnVariable(gdjs.Level_321Code.GDEnemyObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Level_321Code.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("LeftEdgeMarker"), gdjs.Level_321Code.GDLeftEdgeMarkerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemyObjects1Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDLeftEdgeMarkerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemyObjects1[i].returnVariable(gdjs.Level_321Code.GDEnemyObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("coin_pickup"), gdjs.Level_321Code.GDcoin_9595pickupObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDcoin_95959595pickupObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDcoin_9595pickupObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDcoin_9595pickupObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDcoin_9595pickupObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HealthBoost"), gdjs.Level_321Code.GDHealthBoostObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDHealthBoostObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDHealthBoostObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDHealthBoostObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDHealthBoostObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(5);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Level_321Code.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isFalling() ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Level_321Code.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Level_321Code.GDPlayerObjects1[0].getPointY("")) < (( gdjs.Level_321Code.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Level_321Code.GDEnemyObjects1[0].getPointY("")));
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDEnemyObjects1 */
/* Reuse gdjs.Level_321Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDEnemyObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").setCanJump();
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(5);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Level_321Code.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects1Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDEnemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_321Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Level_321Code.GDPlayerObjects1[i].getVariableNumber(gdjs.Level_321Code.GDPlayerObjects1[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_321Code.GDPlayerObjects1[k] = gdjs.Level_321Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Level_321Code.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].returnVariable(gdjs.Level_321Code.GDPlayerObjects1[i].getVariables().getFromIndex(0)).setNumber(1);
}
}
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("hit");
}
}

{ //Subevents
gdjs.Level_321Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.Level_321Code.GDNextLevelObjects1.length = 0;

gdjs.Level_321Code.GDPlayerObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Level_321Code.GDNextLevelObjects1_1final.length = 0;
gdjs.Level_321Code.GDPlayerObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() <= 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(runtimeScene.getObjects("NextLevel"), gdjs.Level_321Code.GDNextLevelObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_321Code.GDPlayerObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDPlayerObjects2Objects, gdjs.Level_321Code.mapOfGDgdjs_9546Level_9595321Code_9546GDNextLevelObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Level_321Code.GDNextLevelObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_321Code.GDNextLevelObjects1_1final.indexOf(gdjs.Level_321Code.GDNextLevelObjects2[j]) === -1 )
            gdjs.Level_321Code.GDNextLevelObjects1_1final.push(gdjs.Level_321Code.GDNextLevelObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Level_321Code.GDPlayerObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_321Code.GDPlayerObjects1_1final.indexOf(gdjs.Level_321Code.GDPlayerObjects2[j]) === -1 )
            gdjs.Level_321Code.GDPlayerObjects1_1final.push(gdjs.Level_321Code.GDPlayerObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Level_321Code.GDNextLevelObjects1_1final, gdjs.Level_321Code.GDNextLevelObjects1);
gdjs.copyArray(gdjs.Level_321Code.GDPlayerObjects1_1final, gdjs.Level_321Code.GDPlayerObjects1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_321Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Level_321Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_321Code.GDPlayerObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Level_321Code.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.Level_321Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Level_321Code.GDBackgroundObjects1.length = 0;
gdjs.Level_321Code.GDBackgroundObjects2.length = 0;
gdjs.Level_321Code.GDPlatformsObjects1.length = 0;
gdjs.Level_321Code.GDPlatformsObjects2.length = 0;
gdjs.Level_321Code.GDFloating_9595PlatformsObjects1.length = 0;
gdjs.Level_321Code.GDFloating_9595PlatformsObjects2.length = 0;
gdjs.Level_321Code.GDPlayerObjects1.length = 0;
gdjs.Level_321Code.GDPlayerObjects2.length = 0;
gdjs.Level_321Code.GDRightEdgeMarkerObjects1.length = 0;
gdjs.Level_321Code.GDRightEdgeMarkerObjects2.length = 0;
gdjs.Level_321Code.GDLeftEdgeMarkerObjects1.length = 0;
gdjs.Level_321Code.GDLeftEdgeMarkerObjects2.length = 0;
gdjs.Level_321Code.GDEnemyObjects1.length = 0;
gdjs.Level_321Code.GDEnemyObjects2.length = 0;
gdjs.Level_321Code.GDcoin_9595pickupObjects1.length = 0;
gdjs.Level_321Code.GDcoin_9595pickupObjects2.length = 0;
gdjs.Level_321Code.GDExitObjects1.length = 0;
gdjs.Level_321Code.GDExitObjects2.length = 0;
gdjs.Level_321Code.GDScoreObjects1.length = 0;
gdjs.Level_321Code.GDScoreObjects2.length = 0;
gdjs.Level_321Code.GDHUDCoinObjects1.length = 0;
gdjs.Level_321Code.GDHUDCoinObjects2.length = 0;
gdjs.Level_321Code.GDHealthObjects1.length = 0;
gdjs.Level_321Code.GDHealthObjects2.length = 0;
gdjs.Level_321Code.GDHealthBoostObjects1.length = 0;
gdjs.Level_321Code.GDHealthBoostObjects2.length = 0;
gdjs.Level_321Code.GDNextLevelObjects1.length = 0;
gdjs.Level_321Code.GDNextLevelObjects2.length = 0;

gdjs.Level_321Code.eventsList2(runtimeScene);
gdjs.Level_321Code.GDBackgroundObjects1.length = 0;
gdjs.Level_321Code.GDBackgroundObjects2.length = 0;
gdjs.Level_321Code.GDPlatformsObjects1.length = 0;
gdjs.Level_321Code.GDPlatformsObjects2.length = 0;
gdjs.Level_321Code.GDFloating_9595PlatformsObjects1.length = 0;
gdjs.Level_321Code.GDFloating_9595PlatformsObjects2.length = 0;
gdjs.Level_321Code.GDPlayerObjects1.length = 0;
gdjs.Level_321Code.GDPlayerObjects2.length = 0;
gdjs.Level_321Code.GDRightEdgeMarkerObjects1.length = 0;
gdjs.Level_321Code.GDRightEdgeMarkerObjects2.length = 0;
gdjs.Level_321Code.GDLeftEdgeMarkerObjects1.length = 0;
gdjs.Level_321Code.GDLeftEdgeMarkerObjects2.length = 0;
gdjs.Level_321Code.GDEnemyObjects1.length = 0;
gdjs.Level_321Code.GDEnemyObjects2.length = 0;
gdjs.Level_321Code.GDcoin_9595pickupObjects1.length = 0;
gdjs.Level_321Code.GDcoin_9595pickupObjects2.length = 0;
gdjs.Level_321Code.GDExitObjects1.length = 0;
gdjs.Level_321Code.GDExitObjects2.length = 0;
gdjs.Level_321Code.GDScoreObjects1.length = 0;
gdjs.Level_321Code.GDScoreObjects2.length = 0;
gdjs.Level_321Code.GDHUDCoinObjects1.length = 0;
gdjs.Level_321Code.GDHUDCoinObjects2.length = 0;
gdjs.Level_321Code.GDHealthObjects1.length = 0;
gdjs.Level_321Code.GDHealthObjects2.length = 0;
gdjs.Level_321Code.GDHealthBoostObjects1.length = 0;
gdjs.Level_321Code.GDHealthBoostObjects2.length = 0;
gdjs.Level_321Code.GDNextLevelObjects1.length = 0;
gdjs.Level_321Code.GDNextLevelObjects2.length = 0;


return;

}

gdjs['Level_321Code'] = gdjs.Level_321Code;
