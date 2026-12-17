function combine(
	first: readonly string[],
	second: readonly string[],
	sentence: (one: string, two: string) => string
): string[] {
	return first.flatMap((one) => second.map((two) => sentence(one, two)));
}

// Additions only. The original hero's phrases belong with its recovered source.
export const HERO_CATCHPHRASES: readonly string[] = [
	'A retry should finish the job, not start another one.',
	'The back button is a promise.',
	'Good errors give you something better to do than refresh.',
	'The least interesting part of a checkout should be the checkout.',
	'A failed scan should never be a dead end.',
	'An empty queue can be excellent news.',
	'The second tap is part of the design.',
	'There is a person at the other end of that timeout.',
	'The best place to catch a surprise is before the save.',
	'I like loading states that know when to leave.',
	'Make the common path short and the recovery path clear.',
	'A readable ID beats a mysterious coincidence.',
	'The cleanest handoff needs the fewest explanations.',
	'Take the smallest step that makes the next step obvious.',
	'The cursor can blink without making the rest of the page wait.',
	'If a detail matters, it deserves a name.',
	'Make the second attempt feel like a continuation.',
	'Nobody should have to memorize the previous screen.',
	'Not every problem needs another setting.',
	'The real test begins when the demo goes off script.',
	'One steady heading can do more than a dozen moving parts.',
	'Design the pause as carefully as the tap.',
	'The most useful screenshot shows someone doing something.',
	'A progress indicator owes you an ending.',
	'Leave enough room for words that were not written in English.',
	'A tiny underline can tell you where to look.',
	'A green build is a good place to start asking questions.',
	'Show what changed and let the rest stay quiet.',
	'Small interface choices become big habits.',
	'A well-named field is a message to the next developer.',
	'Keep the data honest and the door out visible.',
	'A scanner should save typing, not require better lighting and luck.',
	'A button should not make a promise the service cannot keep.',
	'Never confuse a slow answer with a wrong one.',
	'Keep a useful draft closer than a perfect form.',
	'Make success recognizable without a celebration.',
	'There is no keyboard shortcut for clarity.',
	'A good fixture makes a weird bug ordinary.',
	'I trust links that say where they lead.',
	'Leave a clear line between a demo and a real record.',
	'Make the nearest exit easy to find.',
	'The right default is the choice people rarely need to change.',
	'A field rename is a small change with a long reach.',
	'Sometimes the best new control is the one you remove.',
	'The interface is not done until it works from the keyboard.',
	'Slow networks deserve a seat at the design review.',
	'Make uncertainty visible instead of calling it success.',
	'One focused test can explain an entire decision.',
	'An app should be as useful after lunch as it was before lunch.',
	'Good software gives you your place back.',
	'I prefer state machines you can sketch on a napkin.',
	'A log should help you find the cause without becoming the cause.',
	'The quietest improvement is often the one people keep.',
	'Make the record easier to trust than the rumor about it.',
	'One accurate sentence beats three labels that say the same thing.',
	'Make room for a longer name, a smaller phone and a tired reader.',
	'The network can forget without the interface forgetting.',
	'Do not make people choose between reading and waiting.',
	'Good typography makes even a status line worth reading.',
	'The best part of finishing a flow is knowing you finished it.',
	...combine(
		[
			'a trade-in check',
			'a repair search',
			'a vendor review',
			'an inventory count',
			'a document lookup',
			'a device setup',
			'a payment review',
			'a stock handoff',
			'a pickup request',
			'a support intake'
		],
		[
			'the next step is visible',
			'the important detail appears first',
			'the original input survives a retry',
			'the final result can be checked later',
			'a second person can pick up where you left off',
			'you can correct one field without redoing the rest',
			'you do not have to wonder whether it saved',
			'the confirmation explains what changed'
		],
		(workflow, result) => `It is easier to finish ${workflow} when ${result}.`
	),
	...combine(
		[
			'A QR result',
			'A search result',
			'A repair summary',
			'A saved draft',
			'A pending request',
			'A receipt preview',
			'A stock entry',
			'A device profile',
			'A vendor record',
			'An order history'
		],
		[
			'what it refers to',
			'when it was last updated',
			'what the next action will change',
			'which details are still missing',
			'what can be edited',
			'where the user can continue',
			'whether there is anything left to do',
			'what will stay the same after a refresh'
		],
		(record, detail) => `${record} should tell you ${detail}.`
	),
	...combine(
		[
			'checking a device',
			'looking up a repair',
			'filing a return',
			'reading a receipt',
			'tracking a document',
			'reviewing a vendor',
			'counting stock',
			'setting up an account',
			'correcting a record',
			'scheduling a pickup'
		],
		[
			'the right error beats a fresh start',
			'a saved step is worth more than a clever transition',
			'one visible next action is plenty',
			'keeping the last choice makes the next choice easier',
			'a clear exit matters as much as a clear entrance',
			'a label should describe the job, not the database',
			'you should not have to remember what you typed',
			'the safest choice should be the easiest to spot'
		],
		(task, principle) => `When you are ${task}, ${principle}.`
	),
	...combine(
		[
			'a blank result',
			'a returned draft',
			'a slow response',
			'an ambiguous label',
			'a disabled button',
			'a repeated click',
			'a lost connection',
			'a duplicate record',
			'an expired link',
			'a partial save'
		],
		[
			'the confirmation screen',
			'the handoff to another person',
			'a visit on a small phone',
			'a session interrupted halfway through',
			'a repeat visit the next morning',
			'a workflow you can finish using the keyboard',
			'the step where someone has to make a decision',
			'a task finished with one hand and divided attention'
		],
		(problem, moment) => `Think through ${problem} before you polish ${moment}.`
	),
	...combine(
		[
			'API change',
			'mobile release',
			'form redesign',
			'validation rule',
			'data import',
			'search update',
			'status rename',
			'device check',
			'handoff',
			'export'
		],
		[
			'the obvious example still works',
			'the old input is not silently misread',
			'an invalid value gets a useful explanation',
			'an interrupted attempt can be recovered',
			'the next person can reproduce the result',
			'the output matches what the screen promised',
			'a retry does not create a duplicate',
			'the smallest supported screen can handle it'
		],
		(change, proof) => `Before calling the ${change} done, show that ${proof}.`
	),
	...combine(
		[
			'Check the original input',
			'Follow the last successful step',
			'Find the first wrong value',
			'Reproduce the smallest case',
			'Compare the old and new shapes',
			'Read the last visible message',
			'Write down the expected result',
			'Try the same request twice',
			'Start with a fresh session',
			'Keep the original record intact'
		],
		[
			'incomplete data',
			'an unreliable network',
			'a complicated handoff',
			'a version update',
			'an intermittent error',
			'a confusing confirmation',
			'a change that must work on old clients',
			'a bug that appears only after a refresh'
		],
		(step, context) => `${step} when working through ${context}.`
	),
	...combine(
		[
			'results page',
			'status history',
			'mobile form',
			'project index',
			'confirmation page',
			'error message',
			'device checklist',
			'repair queue',
			'document timeline',
			'receipt'
		],
		[
			'easier to scan',
			'possible to read without zooming',
			'clear about what changed',
			'less dependent on color',
			'useful with only a keyboard',
			'readable after translation',
			'easier to return to',
			'clear even without an animation'
		],
		(screen, quality) => `Make the ${screen} ${quality} before adding another feature.`
	),
	...combine(
		[
			'what the user typed',
			'which action was attempted',
			'what the app already knows',
			'which step last succeeded',
			'which values came from a scan',
			'which step can be retried',
			'what has been confirmed',
			'which record the person is viewing',
			'what has not been sent yet',
			'what can be changed safely'
		],
		[
			'a request times out',
			'the screen reloads',
			'the network comes back',
			'the user navigates back',
			'one part completes before another',
			'the browser opens a second tab',
			'a response is delayed',
			'the account session ends'
		],
		(detail, event) => `Do not make people guess ${detail} after ${event}.`
	),
	...combine(
		[
			'a field name',
			'a request ID',
			'a timestamp',
			'a version number',
			'a status label',
			'a confirmation code',
			'a page title',
			'an anchor link',
			'a test fixture',
			'a single example'
		],
		[
			'a conversation about the last change',
			'a second attempt at the same task',
			'a handoff between teams',
			'a search for the right record',
			'a review of what went wrong',
			'a return to work the next day',
			'a comparison between two versions',
			'an explanation of what to do next'
		],
		(detail, moment) => `Sometimes ${detail} is what makes ${moment} easier.`
	),
	...combine(
		[
			'A narrow screen',
			'A stale link',
			'A high zoom level',
			'A slow connection',
			'A second visit',
			'A changed language',
			'A long title',
			'A new device',
			'A reader using only a keyboard',
			'A reader in a hurry'
		],
		[
			'the page still explains itself',
			'the recovery path is obvious',
			'the copy says enough without the picture',
			'the important detail is easy to find',
			'more than one path has been tested',
			'the page relies on native controls',
			'the labels explain the action',
			'the design leaves enough room to adapt'
		],
		(context, result) => `${context} is a good way to find out whether ${result}.`
	),
	...combine(
		[
			'Make the button tell the truth',
			'Put the decision in the right place',
			'Explain the next step in plain words',
			'Keep the most useful information in sight',
			'Let the user finish at their own pace',
			'Make the selection visible',
			'Keep text readable at a glance',
			'Give the last action a name',
			'Keep the way back familiar',
			'Show the outcome before asking for another action'
		],
		[
			'a form somebody fills every day',
			'a checklist somebody uses while standing',
			'a lookup someone repeats under pressure',
			'a record that passes through several hands',
			'a page that works on somebody else’s phone',
			'a tool for a shift that started early',
			'a handoff done at the end of the day',
			'a site someone is seeing for the first time'
		],
		(principle, context) => `${principle}, especially in ${context}.`
	),
	...combine(
		[
			'The first screen',
			'The last message',
			'The confirmation',
			'The error state',
			'The dashboard',
			'The detail view',
			'The empty list',
			'The page title',
			'The menu',
			'The status panel'
		],
		[
			'a useful answer in one glance',
			'a reader who has never seen the workflow',
			'a label that explains what to do',
			'a direct route back to the work',
			'an explanation that does not blame the user',
			'meaning that survives a change of language',
			'content that stands on its own without an image',
			'a clear distinction between done and still waiting'
		],
		(surface, goal) => `${surface} is a good place to design for ${goal}.`
	),
	...combine(
		[
			'how to resume the work',
			'when the request left the device',
			'why the response needs attention',
			'which record needs review',
			'whether a new attempt is safe',
			'what had already been saved',
			'what information can still change',
			'where to find the result later',
			'which information the service depends on',
			'how to correct the wrong value'
		],
		[
			'the day has been long',
			'the connection keeps dropping',
			'the workstation is shared',
			'the phone screen is small',
			'the next person takes over',
			'the desk is busy',
			'a deadline is close',
			'the service takes its time to answer'
		],
		(question, context) => `Showing ${question} helps when ${context}.`
	),
	...combine(
		[
			'the plainest HTML that works',
			'the smallest fixture that fails',
			'a real link to the next step',
			'one error message with a verb',
			'a label you could say out loud',
			'the actual height of the screenshot',
			'a field test with realistic input',
			'a sequence you can repeat tomorrow',
			'the original value on a failed save',
			'a note about what has not been verified'
		],
		[
			'a clever shortcut',
			'an extra control',
			'a new one-off layout',
			'an elaborate transition',
			'a second explanation',
			'a new customization',
			'a substitute for testing the real path',
			'an answer that only works in the demo'
		],
		(first, extra) => `Start with ${first} before reaching for ${extra}.`
	),
	...combine(
		[
			'an old account name',
			'a renamed status',
			'a missing timestamp',
			'a new required field',
			'a changed event name',
			'a blank value',
			'a retired code',
			'an extra character',
			'an unexpected locale',
			'an unfamiliar version'
		],
		[
			'a service update',
			'a partner handoff',
			'an older client',
			'a saved export',
			'a recent import',
			'a fresh registration',
			'a request brought back from a retry',
			'a record made before the current release'
		],
		(value, source) => `Check what happens when ${source} gives you ${value}.`
	),
	...combine(
		[
			'the keyboard focus',
			'the order of the actions',
			'the text of the next step',
			'the selected option',
			'the name of the current record',
			'the final status',
			'the way back to the list',
			'the last edit',
			'the path to a useful explanation',
			'the difference between two versions'
		],
		[
			'the viewport gets smaller',
			'the user magnifies the page',
			'the labels grow after translation',
			'a connection drops',
			'a detail screen opens directly',
			'the page loads without JavaScript',
			'one of the images fails to load',
			'a browser restores a previous visit'
		],
		(detail, event) => `Keep ${detail} clear even when ${event}.`
	),
	...combine(
		[
			'The best repair flow',
			'The best device checklist',
			'The best tracking page',
			'The best vendor tool',
			'The best stock screen',
			'The best form',
			'The best mobile detail view',
			'The best confirmation screen',
			'The best filter',
			'The best project index'
		],
		[
			'does not hide the next decision',
			'does not make a failed attempt look successful',
			'shows enough context to act',
			'makes the most likely task the easiest one',
			'is useful before every pixel has loaded',
			'makes a second visit easier than the first',
			'gives you one less thing to remember',
			'uses its best space for the actual work'
		],
		(surface, behavior) => `${surface} ${behavior}.`
	),
	...combine(
		[
			'the initial request',
			'the reason for the retry',
			'the expected destination',
			'the visible field label',
			'the version of the contract',
			'the outcome the user can check',
			'the point where the app stops waiting',
			'the first useful record',
			'the next safe action',
			'the moment someone needs to stop'
		],
		[
			'a new teammate',
			'a reader of a bug report',
			'the person who runs the next test',
			'someone on a slower network',
			'someone opening the link from a phone',
			'a colleague on the next shift',
			'the person picking the work back up tomorrow',
			'a visitor who has not seen the old version'
		],
		(detail, reader) => `Make ${detail} easy to find for ${reader}.`
	)
];
