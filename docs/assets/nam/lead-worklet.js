// SPDX-License-Identifier: MIT
import {createLeadAmp} from './lstm.js';
class LeadInsert extends AudioWorkletProcessor {
  constructor({processorOptions:{module,model,drive}}){
    super();
    this.render=createLeadAmp(module,model,drive);
    this.port.onmessage=()=>{this.render=null;};
  }
  process(inputs,outputs){
    if (!this.render) return false;
    const out=outputs[0][0];
    this.render(inputs[0]?.[0],out,0,out.length);
    return true;
  }
}
registerProcessor('workshop-lead',LeadInsert);
