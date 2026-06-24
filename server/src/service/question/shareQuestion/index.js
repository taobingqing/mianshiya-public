const app = require('../../../app');
const { getLoginUser } = require('../../user/userService');

const db = app.database();
const _ = db.command;

/**
 * 题目分享数 +1
 * @param event
 * @param context
 * @return {Promise<*>}
 */
exports.main = async (event, context) => {
  const { questionId } = event;
  if (!questionId) {
    return;
  }

  // Require authentication to prevent anonymous abuse
  await getLoginUser(context);

  return await db
    .collection('question')
    .doc(questionId)
    .update({
      shareNum: _.inc(1),
      _updateTime: new Date(),
    });
};
